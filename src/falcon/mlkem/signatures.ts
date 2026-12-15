import * as starknet from 'starknet';
import { slhDsa } from 'starknet/slh-dsa';
import type { Falcon512AccountType } from '../accountType';
import { PACKED_SLOTS } from '../s2morrow/constants';
import { parseFelt } from '../s2morrow/felt';
import { verifyMessage } from '../verify';

/** The felts of an SLH-DSA key, as `get_public_key` gives them after their count: PK.seed, PK.root. */
const SLH_DSA_KEY_FELTS = 2;

/** The end of the error messages: the accounts that the key exchange accepts. */
const ACCEPTED_ACCOUNTS =
  "a post-quantum account that stores its key (a Falcon-512 'poseidon' or OpenZeppelin account, " +
  'or an SLH-DSA account)';

/**
 * Checks that an account signed a message of the key exchange, with a post-quantum signature.
 * The function reads the public key that the account stores (`get_public_key`). Then it checks
 * the signature with this key, off-chain. The answer of `get_public_key` tells the scheme:
 * - `2`, then 2 felts: an SLH-DSA account. Its signature is checked by `starknet/slh-dsa`, with
 *   the account type `'blake2s'`, then `'blake2s-tagged'`: both types store their key in the same
 *   way, and their signatures have the same length. The signature is valid when one of the two
 *   types accepts it. This is safe: each check uses the key that the account stores.
 * - `29`, then 29 felts: a Falcon-512 account, `'poseidon'` or one of the two accounts of
 *   OpenZeppelin. The length of the signature tells its layout.
 *
 * It refuses a Stark (ECDSA) account (its `get_public_key` gives one felt), an S2morrow account
 * (it has no `get_public_key`), and an account that is not deployed. To accept another
 * post-quantum signature later, change this function only.
 * @param {ProviderInterface} provider the provider that reads the public key of the account
 * @param {TypedData} typedData the message
 * @param {Signature} signature the signature of the message
 * @param {BigNumberish} accountAddress the address of the account that signed the message
 * @returns {Promise<void>} nothing: the function returns only when the signature is valid
 * @throws {Error} when the account is not a deployed post-quantum account that stores its key, or
 * when the signature is not valid
 * @example
 * ```typescript
 * const signature = await aliceFalconAccount.signMessage(typedData);
 * await checkSignature(myProvider, typedData, signature, aliceFalconAccount.address);
 * // returns: the signature is valid
 * await checkSignature(myProvider, typedData, signature, myStarkAccount.address);
 * // throws Error("ML-KEM: the account 0x… is not a post-quantum account that stores its key (…).")
 * ```
 */
export async function checkSignature(
  provider: starknet.ProviderInterface,
  typedData: starknet.TypedData,
  signature: starknet.Signature,
  accountAddress: starknet.BigNumberish
): Promise<void> {
  const address = starknet.num.toHex(parseFelt(accountAddress, 'ML-KEM account address'));
  let answer: string[];
  try {
    answer = await provider.callContract({
      contractAddress: address,
      entrypoint: 'get_public_key',
    });
  } catch (error) {
    throw new Error(
      `ML-KEM: cannot read the public key of the account ${address}. The account must be ` +
        `deployed, and must be ${ACCEPTED_ACCOUNTS}.`,
      { cause: error }
    );
  }
  // An SLH-DSA account answers 2, then PK.seed and PK.root, whatever its account type.
  if (answer.length === SLH_DSA_KEY_FELTS + 1 && BigInt(answer[0]) === BigInt(SLH_DSA_KEY_FELTS)) {
    const key = answer.slice(1);
    let isValid = false;
    try {
      isValid =
        slhDsa.verifyMessage(typedData, signature, key, address, { accountType: 'blake2s' }) ||
        slhDsa.verifyMessage(typedData, signature, key, address, { accountType: 'blake2s-tagged' });
    } catch (error) {
      // For example, a key felt not below 2^128: another contract that also answers 3 felts.
      throw new Error(`ML-KEM: the signature of the account ${address} is not valid.`, {
        cause: error,
      });
    }
    if (!isValid) {
      throw new Error(`ML-KEM: the signature of the account ${address} is not valid.`);
    }
    return;
  }
  // A Falcon-512 account answers 29, then the 29 felts of its key.
  if (answer.length !== PACKED_SLOTS + 1 || BigInt(answer[0]) !== BigInt(PACKED_SLOTS)) {
    throw new Error(`ML-KEM: the account ${address} is not ${ACCEPTED_ACCOUNTS}.`);
  }
  // The number of felts tells how to read the signature. 61 felts: hashed with Poseidon, with a
  // hint. 60 felts: hashed with SHAKE-256, with a hint, which makes the on-chain check cheaper. 31
  // felts: hashed with SHAKE-256, no hint. This check is about who signed, with the stored key.
  const length = Array.isArray(signature) ? signature.length : 0;
  let accountType: Falcon512AccountType;
  if (length === 61) {
    accountType = 'poseidon';
  } else if (length === 60) {
    accountType = 'oz-hint';
  } else if (length === 31) {
    accountType = 'oz-direct';
  } else {
    throw new Error(
      `ML-KEM: the signature of the account ${address} is not a Falcon-512 signature.`
    );
  }
  if (!verifyMessage(typedData, signature, answer.slice(1), address, { accountType })) {
    throw new Error(`ML-KEM: the signature of the account ${address} is not valid.`);
  }
}

// Key change of the SLH-DSA account (`set_public_key`, the same as in OpenZeppelin's accounts): the
// hash that the new key signs to accept the account.
import * as starknet from 'starknet';
import { parseFelt, PUBLIC_KEY_FELTS } from './encoding';

/**
 * Hash that the new key signs to accept a key change of the SLH-DSA account:
 * Poseidon('StarkNet Message', 'accept_ownership', account address, Poseidon(current key)).
 * It holds no chain id, nonce or expiry: an acceptance is not single-use.
 * @param {BigNumberish} accountAddress the address of the account
 * @param {BigNumberish[]} currentPublicKey the 2 felts of the key that the account holds now, or
 * none for a first migration from a Stark account
 * @returns {string} the hash to sign, as a hex string
 * @throws {Error} when the current key has neither 2 felts nor none, or a value is not a felt252
 * @example
 * ```typescript
 * const result = ownershipAcceptanceHash(accountAddress, currentSigner.getPackedPublicKey());
 * // result = '0x…' (the hash that the new key signs)
 * ```
 */
export function ownershipAcceptanceHash(
  accountAddress: starknet.BigNumberish,
  currentPublicKey: readonly starknet.BigNumberish[]
): string {
  if (
    !Array.isArray(currentPublicKey) ||
    (currentPublicKey.length !== PUBLIC_KEY_FELTS && currentPublicKey.length !== 0)
  ) {
    throw new Error('SLH-DSA: current public key must have 2 felts, or none');
  }
  const address = parseFelt(accountAddress, 'account address');
  const key = currentPublicKey.map((x, i) => parseFelt(x, `current public key[${i}]`));
  const { computePoseidonHashOnElements } = starknet.hash;
  return computePoseidonHashOnElements([
    starknet.CairoBytes31.fromText('StarkNet Message').toBigInt(),
    starknet.CairoBytes31.fromText('accept_ownership').toBigInt(),
    address,
    computePoseidonHashOnElements(key),
  ]);
}

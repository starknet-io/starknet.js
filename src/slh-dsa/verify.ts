import * as starknet from 'starknet';
import { parseSlhDsaOptions, type SlhDsaOptions } from './accountType';
import {
  feltsToBytes,
  hashToBytes,
  parseFelt,
  PUBLIC_KEY_FELTS,
  PUBLIC_KEY_LENGTH,
  SIGNATURE_FELTS,
  toBytes,
} from './encoding';
import { getEngine } from './engine';

/**
 * Reads a public key given as 32 bytes, as a hex string, or as the 2 felts the account stores.
 * @param {Uint8Array | string | BigNumberish[]} publicKey the public key
 * @returns {Uint8Array} the public key, 32 bytes
 * @throws {Error} when the key has a wrong length, or a felt is not below 2^128
 * @example
 * ```typescript
 * const { publicKey } = slhDsa.generateKeyPair({ accountType: 'blake2s' });
 * const result = toPublicKeyBytes(slhDsa.getPackedPublicKey(publicKey));
 * // result = publicKey (the same 32 bytes)
 * ```
 */
function toPublicKeyBytes(
  publicKey: Uint8Array | string | readonly starknet.BigNumberish[]
): Uint8Array {
  if (Array.isArray(publicKey)) {
    if (publicKey.length !== PUBLIC_KEY_FELTS) {
      throw new Error(`SLH-DSA: packed public key must have ${PUBLIC_KEY_FELTS} felts`);
    }
    const felts = publicKey.map((x, i) => parseFelt(x, `public key[${i}]`));
    return feltsToBytes(felts, 'public key');
  }
  return toBytes(publicKey as Uint8Array | string, PUBLIC_KEY_LENGTH, 'public key');
}

/**
 * Reads the 491 felts of a signature as bytes, or gives undefined when they are not a well-formed
 * signature: the account refuses such a signature, without an error.
 * @param {Signature} signature the signature to read
 * @returns {Uint8Array | undefined} the 7856 bytes of the signature, or undefined
 * @example
 * ```typescript
 * const result = signatureToBytes(['0x1', '0x2']);
 * // result = undefined (a signature has 491 felts)
 * ```
 */
function signatureToBytes(signature: starknet.Signature): Uint8Array | undefined {
  if (!Array.isArray(signature) || signature.length !== SIGNATURE_FELTS) return undefined;
  try {
    const felts = signature.map((x, i) => parseFelt(x, `signature[${i}]`));
    return feltsToBytes(felts, 'signature');
  } catch {
    return undefined;
  }
}

/**
 * Checks off-chain a signature of a hash, as the account does on-chain.
 * @param {Signature} signature the signature: 491 felts
 * @param {BigNumberish} msgHash the signed hash, a felt252
 * @param {Uint8Array | string | BigNumberish[]} publicKey the public key: 32 bytes, a hex string, or
 * the 2 felts stored by the account (`get_public_key` gives `[2, PK.seed, PK.root]`: pass the last 2)
 * @param {SlhDsaOptions} options `accountType`: the type of the account
 * @returns {boolean} true when the signature is valid. A signature that is not 491 felts below
 * 2^128, or a hash that is not a felt252, gives false
 * @throws {Error} when the options or the public key are invalid
 * @example
 * ```typescript
 * const options = { accountType: 'blake2s' } as const;
 * const { secretKey, publicKey } = slhDsa.generateKeyPair(options);
 * const signer = new SlhDsaSigner(secretKey, options);
 * const signature = await signer.signMessage(myTypedData, accountAddress);
 * const msgHash = typedData.getMessageHash(myTypedData, accountAddress);
 * const result = slhDsa.verify(signature, msgHash, publicKey, options);
 * // result = true
 * ```
 */
export function verify(
  signature: starknet.Signature,
  msgHash: starknet.BigNumberish,
  publicKey: Uint8Array | string | readonly starknet.BigNumberish[],
  options: SlhDsaOptions
): boolean {
  const accountType = parseSlhDsaOptions(options);
  const publicKeyBytes = toPublicKeyBytes(publicKey);
  let hash: bigint;
  try {
    hash = parseFelt(msgHash, 'message hash');
  } catch {
    return false;
  }
  const signatureBytes = signatureToBytes(signature);
  if (signatureBytes === undefined) return false;
  return getEngine(accountType).verify(signatureBytes, hashToBytes(hash), publicKeyBytes);
}

/**
 * Checks off-chain a signature of a SNIP-12 message (TypedData), as the account does with
 * `is_valid_signature`.
 * @param {TypedData} message the signed message
 * @param {Signature} signature the signature: 491 felts
 * @param {Uint8Array | string | BigNumberish[]} publicKey the public key: 32 bytes, a hex string, or
 * its 2 felts
 * @param {BigNumberish} accountAddress the address of the account that signed
 * @param {SlhDsaOptions} options `accountType`: the type of the account
 * @returns {boolean} true when the signature is valid
 * @throws {Error} when the options or the public key are invalid
 * @example
 * ```typescript
 * const options = { accountType: 'blake2s' } as const;
 * const signature = await mySigner.signMessage(myTypedData, accountAddress);
 * const result = slhDsa.verifyMessage(myTypedData, signature, publicKey, accountAddress, options);
 * // result = true
 * ```
 */
export function verifyMessage(
  message: starknet.TypedData,
  signature: starknet.Signature,
  publicKey: Uint8Array | string | readonly starknet.BigNumberish[],
  accountAddress: starknet.BigNumberish,
  options: SlhDsaOptions
): boolean {
  const msgHash = starknet.typedData.getMessageHash(message, accountAddress);
  return verify(signature, msgHash, publicKey, options);
}

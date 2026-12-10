import { gen, PARAMS, slh_dsa_blake2s_128s } from '../thirdParty/noble-post-quantum/slh-dsa';
import type { SlhDsaAccountType } from './accountType';
import { taggedBlake2sContext } from './taggedBlake2s';

/** The SLH-DSA functions that `starknet/slh-dsa` uses, for one account type. */
export type SlhDsaEngine = {
  /**
   * Makes a key pair. With a seed (48 bytes: SK.seed, SK.prf, PK.seed), the result is always the same.
   * @param {Uint8Array} [seed] 48 bytes; by default, drawn at random
   * @returns {{ secretKey: Uint8Array; publicKey: Uint8Array }} a secret key of 64 bytes and its
   * public key of 32 bytes
   * @example
   * ```typescript
   * const result = blake2sEngine.keygen();
   * // result = { secretKey: Uint8Array(64) [...], publicKey: Uint8Array(32) [...] }
   * ```
   */
  keygen: (seed?: Uint8Array) => { secretKey: Uint8Array; publicKey: Uint8Array };
  /**
   * Signs a message, with the context and the randomness of the account type.
   * @param {Uint8Array} message the bytes to sign
   * @param {Uint8Array} secretKey the secret key, 64 bytes
   * @returns {Uint8Array} the signature, 7856 bytes
   * @example
   * ```typescript
   * const { secretKey } = blake2sEngine.keygen();
   * const result = blake2sEngine.sign(new Uint8Array(32), secretKey);
   * // result = Uint8Array(7856) [...]
   * ```
   */
  sign: (message: Uint8Array, secretKey: Uint8Array) => Uint8Array;
  /**
   * Checks a signature of a message, with the context of the account type.
   * @param {Uint8Array} signature the signature, 7856 bytes
   * @param {Uint8Array} message the signed bytes
   * @param {Uint8Array} publicKey the public key, 32 bytes
   * @returns {boolean} true when the signature is valid
   * @example
   * ```typescript
   * const { secretKey, publicKey } = blake2sEngine.keygen();
   * const message = new Uint8Array(32);
   * const result = blake2sEngine.verify(blake2sEngine.sign(message, secretKey), message, publicKey);
   * // result = true
   * ```
   */
  verify: (signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array) => boolean;
};

/**
 * The engine of the account type `'blake2s'`: the copy of `@noble/post-quantum` 0.7.1, with the
 * BLAKE2s variant added to it (see `src/thirdParty/noble-post-quantum/PATCH.md`). Empty context, and a
 * new random value for each signature (the default of FIPS 205). This file is the only one of
 * `src/slh-dsa/` that imports code from the copy (`taggedBlake2s.ts` imports only its types).
 */
export const blake2sEngine: SlhDsaEngine = Object.freeze({
  keygen: (seed?: Uint8Array) => slh_dsa_blake2s_128s.keygen(seed),
  sign: (message: Uint8Array, secretKey: Uint8Array) =>
    slh_dsa_blake2s_128s.sign(message, secretKey),
  verify: (signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array) =>
    slh_dsa_blake2s_128s.verify(signature, message, publicKey),
});

/**
 * The context of every message signed for the account type `'blake2s-tagged'`. FIPS 205 puts it
 * before the message: the account checks a signature of `0x00 || 29 || context || hash`.
 */
const TAGGED_CONTEXT = new TextEncoder().encode('STARKNET/ACCOUNT-SIGNATURE/v0');

/** SLH-DSA-128s with the hash functions of `taggedBlake2s.ts`. */
const slhDsaBlake2sTagged128s = gen(PARAMS['128s'], {
  isCompressed: false,
  getContext: taggedBlake2sContext,
});

/**
 * The engine of the account type `'blake2s-tagged'`: the SLH-DSA code of the copy of noble, with the
 * hash functions of `taggedBlake2s.ts`. Signing is deterministic: `extraEntropy: false` uses PK.seed as
 * the random value (FIPS 205, section 9.2), so the same key and message always give the same
 * signature.
 */
export const blake2sTaggedEngine: SlhDsaEngine = Object.freeze({
  keygen: (seed?: Uint8Array) => slhDsaBlake2sTagged128s.keygen(seed),
  sign: (message: Uint8Array, secretKey: Uint8Array) =>
    slhDsaBlake2sTagged128s.sign(message, secretKey, {
      context: TAGGED_CONTEXT,
      extraEntropy: false,
    }),
  verify: (signature: Uint8Array, message: Uint8Array, publicKey: Uint8Array) =>
    slhDsaBlake2sTagged128s.verify(signature, message, publicKey, { context: TAGGED_CONTEXT }),
});

/**
 * The engine of an account type.
 * @param {SlhDsaAccountType} accountType the account type, already checked
 * @returns {SlhDsaEngine} its engine
 * @example
 * ```typescript
 * const result = getEngine('blake2s-tagged');
 * // result = blake2sTaggedEngine
 * ```
 */
export function getEngine(accountType: SlhDsaAccountType): SlhDsaEngine {
  switch (accountType) {
    case 'blake2s-tagged':
      return blake2sTaggedEngine;
    default: // 'blake2s'
      return blake2sEngine;
  }
}

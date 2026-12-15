/**
 * The SLH-DSA accounts that `starknet/slh-dsa` signs for. The account type fixes the hash function
 * of the scheme, and the public key is computed with this hash. So the type is part of the key: a
 * key made for one type is useless for another one.
 *
 * - `'blake2s'`: the account `SlhDsaBlake2sAccountUpgradeable`, class
 *   `0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9` (compiled with Cairo
 *   2.22.0). SLH-DSA-128s, built as the SHA2 instantiation of FIPS 205 (category 1), with BLAKE2s in
 *   place of SHA-256 and the full 32-byte ADRS. It does not conform to FIPS 205. Public key of 2
 *   felts, signature of 491 felts. Each signature uses a new random value.
 * - `'blake2s-tagged'`: the account `SlhBlake2s128sAccountUpgradeable`, class
 *   `0x77bbf717b8d23178d2e21e9373e05526cc042c762a4421e65fcb9695f2b4c9c` (compiled with Cairo 2.22.0).
 *   SLH-DSA-128s, built as the SHAKE instantiation of FIPS 205 (category 1), with BLAKE2s-256 in
 *   place of SHAKE256: each hash function hashes a header with its own tag before its inputs, and
 *   the ADRS takes 20 bytes. The signed message has the context `STARKNET/ACCOUNT-SIGNATURE/v0`.
 *   Signing is deterministic (FIPS 205, section 9.2): the same key and message always give the same
 *   signature. It does not conform to FIPS 205. Public key of 2 felts, signature of 491 felts.
 */
export type SlhDsaAccountType = 'blake2s' | 'blake2s-tagged';

/** Options of `SlhDsaSigner` and of the functions of `slhDsa`. */
export type SlhDsaOptions = {
  /** The type of the account that checks the signatures. Required: there is no default. */
  accountType: SlhDsaAccountType;
};

const ACCOUNT_TYPES: readonly SlhDsaAccountType[] = Object.freeze(['blake2s', 'blake2s-tagged']);

/**
 * Reads the options of `starknet/slh-dsa` strictly. The account type is required, because the key
 * depends on it: an unknown option, an unknown value or a missing account type is an error, never a
 * silent default.
 * @param {unknown} options the options given by the caller
 * @returns {SlhDsaAccountType} the account type
 * @throws {Error} when the options are not an object, have an unknown key, or have no accountType or
 * an unknown one
 * @example
 * ```typescript
 * const result = parseSlhDsaOptions({ accountType: 'blake2s' });
 * // result = 'blake2s'
 * parseSlhDsaOptions(undefined);
 * // throws Error('SLH-DSA: options with an accountType are required')
 * parseSlhDsaOptions({ acountType: 'blake2s' });
 * // throws Error('SLH-DSA: unknown option "acountType"')
 * ```
 */
export function parseSlhDsaOptions(options: unknown): SlhDsaAccountType {
  if (typeof options !== 'object' || options === null || Array.isArray(options)) {
    throw new Error('SLH-DSA: options with an accountType are required');
  }
  Object.keys(options).forEach((key) => {
    if (key !== 'accountType') throw new Error(`SLH-DSA: unknown option "${key}"`);
  });
  const { accountType } = options as Partial<SlhDsaOptions>;
  if (accountType === undefined) throw new Error('SLH-DSA: accountType is required');
  if (!ACCOUNT_TYPES.includes(accountType)) {
    throw new Error(
      `SLH-DSA: unknown accountType "${String(accountType)}" (expected 'blake2s' or 'blake2s-tagged')`
    );
  }
  return accountType;
}

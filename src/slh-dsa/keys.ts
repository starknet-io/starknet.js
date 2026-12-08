import { parseSlhDsaOptions, type SlhDsaAccountType, type SlhDsaOptions } from './accountType';
import { bytesToFelts, PUBLIC_KEY_LENGTH, SECRET_KEY_LENGTH, toBytes } from './encoding';
import { getEngine } from './engine';

/** A SLH-DSA key pair: a secret key of 64 bytes, and its public key of 32 bytes. */
export type SlhDsaKeyPair = { secretKey: Uint8Array; publicKey: Uint8Array };

/** Length of the seed of a key: SK.seed, SK.prf and PK.seed, the first 48 bytes of the secret key. */
const SEED_LENGTH = 48;

/**
 * Creates a new key pair for an account type, from 48 random bytes. Takes about 1 s.
 * @param {SlhDsaOptions} options `accountType`: the type of the account that will use the key
 * @returns {SlhDsaKeyPair} the secret key (64 bytes) and the public key (32 bytes)
 * @throws {Error} when the options are invalid
 * @example
 * ```typescript
 * const result = slhDsa.generateKeyPair({ accountType: 'blake2s' });
 * // result = { secretKey: Uint8Array(64) [...], publicKey: Uint8Array(32) [...] }
 * ```
 */
export function generateKeyPair(options: SlhDsaOptions): SlhDsaKeyPair {
  const accountType = parseSlhDsaOptions(options);
  return getEngine(accountType).keygen();
}

/**
 * Checks a secret key and returns its public key. The secret key holds its public key (its last 32
 * bytes); this function computes it again from the seeds, and compares. Takes about 1 s.
 * @param {Uint8Array} secretKey the secret key, 64 bytes; not modified
 * @param {SlhDsaAccountType} accountType the account type, already checked
 * @returns {Uint8Array} the public key, 32 bytes
 * @throws {Error} when the public key computed from the seeds differs: a corrupted key, or a key
 * made for another account type
 * @example
 * ```typescript
 * const { secretKey, publicKey } = slhDsa.generateKeyPair({ accountType: 'blake2s' });
 * const result = checkedPublicKey(secretKey, 'blake2s');
 * // result = publicKey (the same 32 bytes)
 * ```
 */
export function checkedPublicKey(
  secretKey: Uint8Array,
  accountType: SlhDsaAccountType
): Uint8Array {
  const seed = secretKey.slice(0, SEED_LENGTH);
  const rebuilt = getEngine(accountType).keygen(seed);
  seed.fill(0);
  rebuilt.secretKey.fill(0);
  // The public key stored in the secret key: its last 32 bytes.
  const stored = secretKey.subarray(SECRET_KEY_LENGTH - PUBLIC_KEY_LENGTH);
  const same = rebuilt.publicKey.every((byte, i) => byte === stored[i]);
  if (!same) {
    throw new Error(
      `SLH-DSA: the secret key does not match accountType '${accountType}' (corrupted key, or a key of another account type)`
    );
  }
  return rebuilt.publicKey;
}

/**
 * Checks a secret key fully, and returns its public key. Takes about 1 s.
 * @param {Uint8Array | string} secretKey the secret key, 64 bytes, as a Uint8Array or a hex string
 * @param {SlhDsaOptions} options `accountType`: the type of the account that uses the key
 * @returns {Uint8Array} the public key, 32 bytes
 * @throws {Error} when the options are invalid, or the secret key has a wrong length or does not
 * match the account type
 * @example
 * ```typescript
 * const { secretKey, publicKey } = slhDsa.generateKeyPair({ accountType: 'blake2s' });
 * const result = slhDsa.getPublicKey(secretKey, { accountType: 'blake2s' });
 * // result = publicKey (the same 32 bytes)
 * ```
 */
export function getPublicKey(secretKey: Uint8Array | string, options: SlhDsaOptions): Uint8Array {
  const accountType = parseSlhDsaOptions(options);
  const bytes = toBytes(secretKey, SECRET_KEY_LENGTH, 'secret key');
  try {
    return checkedPublicKey(bytes, accountType);
  } finally {
    bytes.fill(0);
  }
}

/**
 * The 2 felts of a public key, in the form the account stores it: PK.seed, then PK.root, each one a
 * little-endian integer of 16 bytes. The constructor calldata of the account is `2`, then these 2
 * felts.
 * @param {Uint8Array | string} publicKey the public key, 32 bytes, as a Uint8Array or a hex string
 * @returns {string[]} the 2 felts, as hex strings
 * @throws {Error} when the public key does not have 32 bytes
 * @example
 * ```typescript
 * const { publicKey } = slhDsa.generateKeyPair({ accountType: 'blake2s' });
 * const result = slhDsa.getPackedPublicKey(publicKey);
 * // result = ['0x…', '0x…'] (PK.seed, then PK.root)
 * ```
 */
export function getPackedPublicKey(publicKey: Uint8Array | string): string[] {
  return bytesToFelts(toBytes(publicKey, PUBLIC_KEY_LENGTH, 'public key'));
}

/* eslint-disable no-bitwise */
// From the bytes of SLH-DSA to the felts of the account, and back. The account stores each 16-byte
// value in one felt, as a little-endian integer below 2^128. It signs the transaction hash as 32
// big-endian bytes.
import { isBytes } from '@noble/hashes/utils.js';
import * as starknet from 'starknet';

/** Bytes in one felt of a key or a signature. */
export const BYTES_PER_FELT = 16;
/** Length of a secret key: SK.seed, SK.prf, PK.seed, PK.root. */
export const SECRET_KEY_LENGTH = 64;
/** Length of a public key: PK.seed, PK.root. */
export const PUBLIC_KEY_LENGTH = 32;
/** Felts of a public key: PK.seed, then PK.root. */
export const PUBLIC_KEY_FELTS = 2;
/** Felts of a signature of SLH-DSA-128s: 7856 bytes. */
export const SIGNATURE_FELTS = 491;

const TWO_POW_128 = 2n ** 128n;
const FELT_STRING = /^(0[xX][0-9a-fA-F]{1,64}|[0-9]{1,76})$/;

/**
 * Reads a felt252 strictly: a bigint or a safe integer, not negative, or a hex or decimal string.
 * A string longer than any felt252 is refused before any conversion.
 * @param {unknown} value the value to read
 * @param {string} label the name of the value, for the error message
 * @returns {bigint} the felt
 * @throws {Error} when the value is not a felt252
 * @example
 * ```typescript
 * const result = parseFelt('0x1f', 'message hash');
 * // result = 31n
 * parseFelt(-1, 'message hash');
 * // throws Error('SLH-DSA: message hash is not a felt252')
 * ```
 */
export function parseFelt(value: unknown, label: string): bigint {
  const accepted =
    (typeof value === 'bigint' && value >= 0n) ||
    (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) ||
    (typeof value === 'string' && FELT_STRING.test(value));
  if (!accepted) throw new Error(`SLH-DSA: ${label} is not a felt252`);
  return new starknet.CairoFelt252(value).toBigInt();
}

/**
 * Copies a key given as bytes or as a hex string, and checks its length.
 * @param {Uint8Array | string} input the key, as a Uint8Array or a hex string (0x optional)
 * @param {number} expectedLength the expected length, in bytes
 * @param {string} label the name of the key, for the error message
 * @returns {Uint8Array} a new copy of the bytes
 * @throws {Error} when the input is neither bytes nor hex, or has another length
 * @example
 * ```typescript
 * const result = toBytes('0x0102', 2, 'key');
 * // result = Uint8Array(2) [1, 2]
 * toBytes('0x0102', 3, 'key');
 * // throws Error('SLH-DSA: key must have 6 hex digits, got 4')
 * ```
 */
export function toBytes(
  input: Uint8Array | string,
  expectedLength: number,
  label: string
): Uint8Array {
  if (isBytes(input)) {
    if (input.length !== expectedLength) {
      throw new Error(`SLH-DSA: ${label} must be ${expectedLength} bytes, got ${input.length}`);
    }
    return Uint8Array.from(input);
  }
  if (typeof input !== 'string') {
    throw new Error(`SLH-DSA: ${label} must be a Uint8Array or a hex string`);
  }
  const hex = starknet.encode.removeHexPrefix(input);
  if (!/^[0-9a-fA-F]*$/.test(hex)) {
    throw new Error(`SLH-DSA: ${label} is not a valid hex string`);
  }
  if (hex.length !== 2 * expectedLength) {
    throw new Error(
      `SLH-DSA: ${label} must have ${2 * expectedLength} hex digits, got ${hex.length}`
    );
  }
  return starknet.encode.hexStringToUint8Array(hex);
}

/**
 * Cuts bytes into felts of 16 bytes, each one read as a little-endian integer.
 * @param {Uint8Array} bytes the bytes; their length is a multiple of 16
 * @returns {string[]} the felts, as hex strings
 * @example
 * ```typescript
 * const bytes = new Uint8Array(16);
 * bytes[0] = 1;
 * const result = bytesToFelts(bytes);
 * // result = ['0x1'] (the first byte is the least significant one)
 * ```
 */
export function bytesToFelts(bytes: Uint8Array): string[] {
  const felts: string[] = [];
  for (let start = 0; start < bytes.length; start += BYTES_PER_FELT) {
    let value = 0n;
    for (let i = BYTES_PER_FELT - 1; i >= 0; i -= 1) {
      value = (value << 8n) | BigInt(bytes[start + i]);
    }
    felts.push(starknet.num.toHex(value));
  }
  return felts;
}

/**
 * Turns felts back into bytes, 16 little-endian bytes per felt.
 * @param {bigint[]} felts the felts, each one below 2^128
 * @param {string} label the name of the value, for the error message
 * @returns {Uint8Array} the bytes, 16 per felt
 * @throws {Error} when a felt is not below 2^128
 * @example
 * ```typescript
 * const result = feltsToBytes([1n], 'public key');
 * // result = Uint8Array(16) [1, 0, 0, …, 0]
 * feltsToBytes([2n ** 128n], 'public key');
 * // throws Error('SLH-DSA: public key[0] is not below 2^128')
 * ```
 */
export function feltsToBytes(felts: readonly bigint[], label: string): Uint8Array {
  const bytes = new Uint8Array(felts.length * BYTES_PER_FELT);
  felts.forEach((felt, index) => {
    if (felt >= TWO_POW_128) throw new Error(`SLH-DSA: ${label}[${index}] is not below 2^128`);
    let value = felt;
    for (let i = 0; i < BYTES_PER_FELT; i += 1) {
      bytes[index * BYTES_PER_FELT + i] = Number(value & 0xffn);
      value >>= 8n;
    }
  });
  return bytes;
}

/**
 * The message that SLH-DSA signs for a hash: the felt as 32 big-endian bytes.
 * @param {bigint} hash the hash, a felt252
 * @returns {Uint8Array} 32 bytes, the most significant first
 * @example
 * ```typescript
 * const result = hashToBytes(1n);
 * // result = Uint8Array(32) [0, 0, …, 0, 1]
 * ```
 */
export function hashToBytes(hash: bigint): Uint8Array {
  const bytes = new Uint8Array(32);
  let value = hash;
  for (let i = 31; i >= 0; i -= 1) {
    bytes[i] = Number(value & 0xffn);
    value >>= 8n;
  }
  return bytes;
}

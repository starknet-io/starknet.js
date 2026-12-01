/* eslint-disable no-bitwise */
import { hexToBytes } from '@noble/curves/utils.js';

import { ADDR_BOUND, ZERO } from '../global/constants';
import { BigNumberish } from '../types';
import { addHexPrefix, removeHexPrefix } from './encode';
import { keccakBn } from './hash';
import { assertInRange, toHex } from './num';
import { isString } from './typed';

/**
 * Format a hex number to '0x' and 64 characters, adding leading zeros if necessary.
 *
 * @param {BigNumberish} address
 * @returns {string} Hex string: 0x followed by 64 characters. No upper case characters in the response.
 * @example
 * ```typescript
 * const result = [31, 0x1f, '31', '0x1f', '0x90591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf'].map(addAddressPadding);
 * // result = [
 * //   '0x000000000000000000000000000000000000000000000000000000000000001f',
 * //   '0x000000000000000000000000000000000000000000000000000000000000001f',
 * //   '0x0000000000000000000000000000000000000000000000000000000000000031',
 * //   '0x000000000000000000000000000000000000000000000000000000000000001f',
 * //   '0x0000090591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf'
 * // ]
 * ```
 */
export function addAddressPadding(address: BigNumberish): string {
  const hex = toHex(isString(address) ? addHexPrefix(address) : address);
  const padded = removeHexPrefix(hex).padStart(64, '0');
  return addHexPrefix(padded);
}

/**
 * Check the validity of a Starknet address, and format it as a hex number: '0x' and 64 characters, adding leading zeros if necessary.
 *
 * A string is read as hexadecimal, with or without its `0x` prefix — so `'31'` is 0x31 — and one
 * holding anything but hexadecimal digits, `'0x'` included, is refused as a malformed address.
 * @param {BigNumberish} address
 * @returns {string} Hex string: 0x followed by 64 characters. No upper case characters in the response.
 * @throws address argument must be a valid address inside the address range bound
 * @example
 * ```typescript
 * const result = [31, 0x1f, '31', '0x1f', '0x90591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf'].map(validateAndParseAddress);
 * // result = [
 * //   '0x000000000000000000000000000000000000000000000000000000000000001f',
 * //   '0x000000000000000000000000000000000000000000000000000000000000001f',
 * //   '0x0000000000000000000000000000000000000000000000000000000000000031',
 * //   '0x000000000000000000000000000000000000000000000000000000000000001f',
 * //   '0x0000090591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf'
 * // ]
 * validateAndParseAddress('test');
 * // throws Error("Invalid Address Format")
 * ```
 */
export function validateAndParseAddress(address: BigNumberish): string {
  // checked before the padding, which would otherwise fail in the words of BigInt, and on the
  // prefixed string rather than on the one the caller passed
  if (isString(address) && !/^(0x)?[0-9a-f]+$/i.test(address)) {
    throw new Error('Invalid Address Format');
  }
  const result = addAddressPadding(address);

  if (!result.match(/^(0x)?[0-9a-fA-F]{64}$/)) {
    throw new Error('Invalid Address Format');
  }

  assertInRange(result, ZERO, ADDR_BOUND - 1n, 'Starknet Address');

  return result;
}

/**
 * Add a checksum to an address.
 * The checksum is the choice of the letters that are written in uppercase.
 * This choice depends on the address.
 * If one character is typed wrong, the uppercase letters do not match in most cases,
 * and {@link validateChecksumAddress} detects the error.
 *
 * A string is read as hexadecimal, with or without its `0x` prefix: `'31'` is 0x31.
 * This is the same rule as in {@link validateAndParseAddress}.
 * @param {BigNumberish} address
 * @returns {string} the address with its checksum: 0x, then 64 characters with the leading zeros.
 * @throws {Error} when the address is not a valid Starknet address (same checks as
 * {@link validateAndParseAddress})
 * @example
 * ```typescript
 * const address = "0x90591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf";
 * const result = getChecksumAddress(address);
 * // result = "0x0000090591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF"
 * // the same address without its 0x prefix gives the same result
 * const result2 = getChecksumAddress("90591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf");
 * // result2 = "0x0000090591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF"
 * ```
 */
// The loop that puts some letters in uppercase comes from ethers.js:
// https://github.com/ethers-io/ethers.js/blob/fc1e006575d59792fa97b4efb9ea2f8cca1944cf/packages/address/src.ts/index.ts#L12
// The hash is different. ethers hashes the text of the address with keccak-256.
// Here, keccakBn() hashes the bytes of the address number with the Starknet keccak.
// So the result is not an Ethereum checksum.
export function getChecksumAddress(address: BigNumberish): string {
  const parsedAddress = validateAndParseAddress(address);
  const chars = removeHexPrefix(parsedAddress).toLowerCase().split('');
  // hash the parsed address: an unprefixed string such as '1f' is read as hex by
  // validateAndParseAddress(), but BigInt('1f') cannot read it
  const hex = removeHexPrefix(keccakBn(parsedAddress));
  const hashed = hexToBytes(hex.padStart(64, '0'));

  for (let i = 0; i < chars.length; i += 2) {
    if (hashed[i >> 1] >> 4 >= 8) {
      chars[i] = chars[i].toUpperCase();
    }
    if ((hashed[i >> 1] & 0x0f) >= 8) {
      chars[i + 1] = chars[i + 1].toUpperCase();
    }
  }

  return addHexPrefix(chars.join(''));
}

/**
 * Check that an address is written exactly as {@link getChecksumAddress} writes it:
 * 0x, then 64 characters with the leading zeros, and the uppercase letters of the checksum.
 *
 * For any other way to write the address, the result is false, even if the address is valid.
 * For example, the result is false for an address in lowercase, without its leading zeros,
 * or without its 0x prefix. The RPC specification writes addresses without their leading zeros.
 * In most cases, the result is also false when there is a typing error.
 * To only check that an address is valid, use {@link validateAndParseAddress}.
 * @param {string} address
 * @returns {boolean} true only if the address is written exactly with its checksum
 * @throws {Error} when the address is not a valid Starknet address (same checks as
 * {@link validateAndParseAddress})
 * @example
 * ```typescript
 * const result1 = validateChecksumAddress("0x0000090591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF");
 * // result1 = true
 * const result2 = validateChecksumAddress("0x90591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF");
 * // result2 = false, because the leading zeros are missing
 * const result3 = validateChecksumAddress("0x0000090591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf");
 * // result3 = false, because all the letters are in lowercase
 * validateChecksumAddress("test");
 * // throws Error("Invalid Address Format")
 * ```
 */
export function validateChecksumAddress(address: string): boolean {
  return getChecksumAddress(address) === address;
}

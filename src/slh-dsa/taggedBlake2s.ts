import { blake2s } from '@noble/hashes/blake2.js';
import { concatBytes } from '@noble/hashes/utils.js';
import type { ADRS, Context, GetContext } from '../thirdParty/noble-post-quantum/slh-dsa';
import type { TRet } from '../thirdParty/noble-post-quantum/utils';

/** The length of each tag, in bytes. Every input then starts on a 4-byte boundary. */
const TAG_LENGTH = 8;

/** The bytes before the inputs: the tag length as a 4-byte little-endian integer, then the tag. */
const HEADER_LENGTH = 4 + TAG_LENGTH;

/** The address of the scheme takes 20 bytes: five 32-bit little-endian words. */
const SHORT_ADDRESS_LENGTH = 20;

/** The longest input of T, in values of n bytes: the 35 chain ends of a WOTS+ key (128s). */
const WOTS_LENGTH = 35;

/**
 * The 12 bytes written before the inputs of one hash function.
 * @param {string} tag the tag of the function, 8 ASCII characters
 * @returns {Uint8Array} the tag length (8, on 4 bytes, little-endian), then the tag
 * @example
 * ```typescript
 * const result = header('SLH-F/v0');
 * // result = Uint8Array(12) [8, 0, 0, 0, 83, 76, 72, 45, 70, 47, 118, 48]
 * ```
 */
function header(tag: string): Uint8Array {
  const bytes = new Uint8Array(HEADER_LENGTH);
  bytes[0] = TAG_LENGTH;
  for (let i = 0; i < TAG_LENGTH; i += 1) bytes[4 + i] = tag.charCodeAt(i);
  return bytes;
}

const F_HEADER = header('SLH-F/v0');
const H_HEADER = header('SLH-H/v0');
const T_HEADER = header('SLH-T/v0');
const PRF_HEADER = header('SLH-P/v0');
const PRF_MSG_HEADER = header('SLH-R/v0');
const H_MSG_HEADER = header('SLH-D/v0');

/**
 * How to build the 20-byte address of the scheme from the 32-byte address of FIPS 205: for each byte
 * of the short address, its position in the address of FIPS 205.
 *
 * FIPS 205 has 8 big-endian words: layer, tree (3 words), type, key pair, chain or height, hash or
 * index. The scheme has 5 little-endian words: layer + type × 2^16, tree (low 32 bits), tree (high 32
 * bits), key pair + (chain or height) × 2^16, hash or index. With the 128s parameters, the layer, the
 * type, the key pair and the chain or height are all below 2^16, and the tree below 2^64: the bytes
 * left out are always 0. For example, the layer is byte 3 of the FIPS 205 address, and becomes byte 0
 * of the short one.
 */
const SHORT_ADDRESS_BYTES = [
  // Word 0: the layer (bytes 2-3), then the type (bytes 18-19).
  3, 2, 19, 18,
  // Word 1: the tree, low 32 bits.
  15, 14, 13, 12,
  // Word 2: the tree, high 32 bits.
  11, 10, 9, 8,
  // Word 3: the key pair (bytes 22-23), then the chain or height (bytes 26-27).
  23, 22, 27, 26,
  // Word 4: the hash address or the tree index.
  31, 30, 29, 28,
];

/**
 * The six hash functions of the account type `'blake2s-tagged'`, for the SLH-DSA code of noble
 * (`gen` of the copy in `src/thirdParty/noble-post-quantum/`).
 *
 * The scheme is SLH-DSA-128s, built as the SHAKE instantiation of FIPS 205 (section 11.1), with two
 * changes. First, each function is a BLAKE2s-256 of a header and its inputs: the header is the tag
 * length 8 (on 4 bytes, little-endian) and a tag that names the function: `SLH-F/v0` (F),
 * `SLH-H/v0` (H), `SLH-T/v0` (T), `SLH-P/v0` (PRF), `SLH-R/v0` (PRF_msg), `SLH-D/v0` (H_msg).
 * Second, the address takes 20 bytes instead of 32. Each output is cut to 16 bytes (n), and the
 * output of H_msg to 30 bytes (m). It does not conform to FIPS 205.
 *
 * So F hashes 12 + 16 + 20 + 16 = 64 bytes: one BLAKE2s block. The functions return views into
 * buffers that the next call overwrites, as the `Context` of noble allows.
 * @param {SphincsOpts} opts the parameters of SLH-DSA: only those of 128s are accepted
 * @returns {Function} a function that takes PK.seed (and SK.seed, to sign) and returns the context
 * @throws {Error} when the parameters are not those of 128s
 * @example
 * ```typescript
 * import { gen, PARAMS } from '../thirdParty/noble-post-quantum/slh-dsa';
 * const slh = gen(PARAMS['128s'], { isCompressed: false, getContext: taggedBlake2sContext });
 * const result = slh.keygen(new Uint8Array(48));
 * // result = { publicKey: Uint8Array(32) [...], secretKey: Uint8Array(64) [...] }
 * ```
 */
export const taggedBlake2sContext: GetContext = (opts) => {
  const { N, K } = opts;
  if (N !== 16 || K !== 14) {
    throw new Error('SLH-DSA: the tagged BLAKE2s scheme is defined for the 128s parameters only');
  }
  // The values start after the header, PK.seed and the address: 48 bytes.
  const valuesOffset = HEADER_LENGTH + N + SHORT_ADDRESS_LENGTH;

  return (publicSeed, secretSeed) => {
    // One buffer for every F, H, T and PRF: the header and the address change at each call, PK.seed
    // stays.
    const input = new Uint8Array(valuesOffset + WOTS_LENGTH * N);
    input.set(publicSeed, HEADER_LENGTH);
    // An empty BLAKE2s state, copied before each hash: faster than a new state at each call.
    const emptyState = blake2s.create();
    const state = emptyState.clone();
    const hashOut = new Uint8Array(32);
    const prfOut = new Uint8Array(32);

    const hashInto = (
      tagHeader: Uint8Array,
      address: ADRS,
      values: Uint8Array,
      length: number,
      out: Uint8Array
    ): Uint8Array => {
      input.set(tagHeader, 0);
      for (let i = 0; i < SHORT_ADDRESS_LENGTH; i += 1) {
        input[HEADER_LENGTH + N + i] = address[SHORT_ADDRESS_BYTES[i]];
      }
      input.set(values.length === length ? values : values.subarray(0, length), valuesOffset);
      // `_cloneInto` is a public method of @noble/hashes: it copies the empty state into `state`.
      // eslint-disable-next-line no-underscore-dangle
      emptyState._cloneInto(state);
      state.update(input.subarray(0, valuesOffset + length)).digestInto(out);
      return out.subarray(0, N);
    };

    const context = {
      PRFaddr: (address: ADRS) => {
        if (!secretSeed) throw new Error('SLH-DSA: no secret seed');
        return hashInto(PRF_HEADER, address, secretSeed, N, prfOut);
      },
      PRFmsg: (secretPrf: Uint8Array, random: Uint8Array, message: Uint8Array) =>
        blake2s(concatBytes(PRF_MSG_HEADER, secretPrf, random, message)).slice(0, N),
      // `publicKey` is PK.seed, then PK.root.
      Hmsg: (randomizer: Uint8Array, publicKey: Uint8Array, message: Uint8Array, outLen: number) =>
        blake2s(concatBytes(H_MSG_HEADER, randomizer.subarray(0, N), publicKey, message)).slice(
          0,
          outLen
        ),
      thash1: (value: Uint8Array, address: ADRS) => hashInto(F_HEADER, address, value, N, hashOut),
      // With the 128s parameters, H hashes 2 values, and T hashes 14 (FORS roots) or 35 (WOTS+).
      thashN: (blocks: number, values: Uint8Array, address: ADRS) =>
        hashInto(blocks === 2 ? H_HEADER : T_HEADER, address, values, blocks * N, hashOut),
      clean: () => {
        emptyState.destroy();
        state.destroy();
        input.fill(0);
        hashOut.fill(0);
        prfOut.fill(0);
      },
    };
    return context as TRet<Context>;
  };
};

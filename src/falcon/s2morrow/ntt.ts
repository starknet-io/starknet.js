/* eslint-disable no-bitwise */
/* eslint-disable no-plusplus */
import { N, Q } from './constants';
import { NTT_ROOTS_ALL } from './nttRoots';

/** Inverse of 2 mod q. */
const I2 = 6145;

/**
 * Reduces an integer to [0, q).
 * @param {number} a an integer, possibly negative
 * @returns {number} a mod q, in [0, q)
 * @example
 * ```typescript
 * const result = modQ(-1);
 * // result = 12288
 * const result2 = modQ(12290);
 * // result2 = 1
 * ```
 */
export const modQ = (a: number): number => ((a % Q) + Q) % Q;

/**
 * base^exponent mod q, by square and multiply.
 * @param {number} base the base
 * @param {number} exponent a non-negative integer
 * @returns {number} the power, in [0, q)
 * @example
 * ```typescript
 * const result = powMod(2, 10);
 * // result = 1024
 * const result2 = powMod(1479, 2);
 * // result2 = 12288   (1479 is a square root of -1 mod q)
 * ```
 */
function powMod(base: number, exponent: number): number {
  let result = 1;
  let b = modQ(base);
  for (let e = exponent; e > 0; e >>= 1) {
    if (e & 1) result = (result * b) % Q;
    b = (b * b) % Q;
  }
  return result;
}

/**
 * Inverse mod q (Fermat); throws for 0. No cache: inputs may be derived from secret keys.
 * @param {number} x an integer that is not a multiple of q
 * @returns {number} the inverse of x mod q, in [1, q)
 * @throws {Error} when x is a multiple of q
 * @example
 * ```typescript
 * const result = invMod(1479);
 * // result = 10810
 * invMod(0);
 * // throws Error("Falcon512: 0 has no inverse mod q")
 * ```
 */
export function invMod(x: number): number {
  const r = modQ(x);
  if (r === 0) throw new Error('Falcon512: 0 has no inverse mod q');
  return powMod(r, Q - 2);
}

/**
 * Roots used at size n (falcon.py `roots_dict_Zq[n]`).
 * @param {number} n a power of 2, from 2 to 512
 * @returns {number[]} the n roots of x^n + 1 mod q, in (r, -r) pairs
 * @example
 * ```typescript
 * const result = nttRoots(4);
 * // result = [4043, 8246, 5146, 7143]
 * ```
 */
export const nttRoots = (n: number): readonly number[] => NTT_ROOTS_ALL.slice(n - 2, 2 * n - 2);

/** Inverse of 2 mod q, multiplied by the inverse of each even-indexed root in NTT_ROOTS_ALL. */
const INV_NTT_ROOTS = Uint16Array.from(
  { length: NTT_ROOTS_ALL.length >> 1 },
  (_, i) => (I2 * invMod(NTT_ROOTS_ALL[2 * i])) % Q
);

/**
 * Throws unless n is a power of 2 from 2 to 512 (the sizes of the NTT).
 * @param {number} n the size to check
 * @throws {Error} when n is not a power of 2 in [2, 512]
 * @example
 * ```typescript
 * checkSize(4);
 * // passes
 * checkSize(3);
 * // throws Error("Falcon512: NTT size must be a power of 2 in [2, 512], got 3")
 * ```
 */
function checkSize(n: number): void {
  if (!Number.isInteger(n) || n < 2 || n > N || (n & (n - 1)) !== 0) {
    throw new Error(`Falcon512: NTT size must be a power of 2 in [2, ${N}], got ${n}`);
  }
}

/**
 * NTT in the falcon.py convention (same as falcon-rs and falcon.cairo). Coefficients may be negative.
 * @param {ArrayLike<number>} f the coefficients, of size a power of 2 from 2 to 512
 * @returns {number[]} the NTT of f, in [0, q)
 * @throws {Error} when the size of f is not a power of 2 in [2, 512]
 * @example
 * ```typescript
 * const result = ntt([1, 2]);
 * // result = [2959, 9332]
 * ntt([1, 2, 3]);
 * // throws Error("Falcon512: NTT size must be a power of 2 in [2, 512], got 3")
 * ```
 */
export function ntt(f: ArrayLike<number>): number[] {
  const n = f.length;
  checkSize(n);
  let src = Array.from(f, modQ);
  let dst = new Array<number>(n);
  // Iterative Stockham NTT: mirrors the recursive even/odd split without bit-reversal or per-call
  // array allocations.
  for (let m = 2; m <= n; m <<= 1) {
    const half = m >> 1;
    const step = n / m;
    const rootsOffset = m - 2;
    for (let j = 0; j < step; j++) {
      const aBase = j * half;
      const bBase = (j + step) * half;
      const outBase = j * m;
      for (let i = 0; i < half; i++) {
        const a = src[aBase + i];
        const wb = (NTT_ROOTS_ALL[rootsOffset + 2 * i] * src[bBase + i]) % Q;
        const sum = a + wb;
        dst[outBase + 2 * i] = sum >= Q ? sum - Q : sum;
        const diff = a - wb;
        dst[outBase + 2 * i + 1] = diff < 0 ? diff + Q : diff;
      }
    }
    const tmp = src;
    src = dst;
    dst = tmp;
  }
  return src;
}

/**
 * Inverse NTT; output in [0, q).
 * @param {ArrayLike<number>} fNtt the NTT values, of size a power of 2 from 2 to 512
 * @returns {number[]} the coefficients, in [0, q)
 * @throws {Error} when the size of fNtt is not a power of 2 in [2, 512]
 * @example
 * ```typescript
 * const result = intt([2959, 9332]);
 * // result = [1, 2]
 * ```
 */
export function intt(fNtt: ArrayLike<number>): number[] {
  const n = fNtt.length;
  checkSize(n);
  let src = Array.from(fNtt, modQ);
  let dst = new Array<number>(n);
  for (let m = n; m >= 2; m >>= 1) {
    const half = m >> 1;
    const step = n / m;
    const invRootsOffset = half - 1;
    for (let j = 0; j < step; j++) {
      const inBase = j * m;
      const aBase = j * half;
      const bBase = (j + step) * half;
      for (let i = 0; i < half; i++) {
        const u = src[inBase + 2 * i];
        const v = src[inBase + 2 * i + 1];
        const sum = u + v;
        const s = sum >= Q ? sum - Q : sum;
        const diff = u - v;
        const d = diff < 0 ? diff + Q : diff;
        dst[aBase + i] = (I2 * s) % Q;
        dst[bBase + i] = (INV_NTT_ROOTS[invRootsOffset + i] * d) % Q;
      }
    }
    const tmp = src;
    src = dst;
    dst = tmp;
  }
  return src;
}

/**
 * Product in Zq[x]/(x^n + 1).
 * @param {ArrayLike<number>} a the first polynomial
 * @param {ArrayLike<number>} b the second polynomial, of the same size
 * @returns {number[]} a·b mod (x^n + 1, q), in [0, q)
 * @throws {Error} when the sizes differ, or are not a power of 2 in [2, 512]
 * @example
 * ```typescript
 * const result = mulZq([1, 1], [1, 1]);
 * // result = [0, 2]   ((1 + x)² = 2x, since x² = -1)
 * ```
 */
export function mulZq(a: ArrayLike<number>, b: ArrayLike<number>): number[] {
  if (a.length !== b.length) throw new Error('Falcon512: polynomial sizes differ');
  const an = ntt(a);
  const bn = ntt(b);
  return intt(an.map((v, i) => (v * bn[i]) % Q));
}

/**
 * Quotient a / b in Zq[x]/(x^n + 1); throws if b is not invertible.
 * @param {ArrayLike<number>} a the dividend
 * @param {ArrayLike<number>} b the divisor, of the same size
 * @returns {number[]} a / b mod (x^n + 1, q), in [0, q)
 * @throws {Error} when the sizes differ, or b is not invertible mod q
 * @example
 * ```typescript
 * const result = divZq([0, 2], [1, 1]);
 * // result = [1, 1]
 * divZq([1, 2], [0, 0]);
 * // throws Error("Falcon512: polynomial is not invertible mod q")
 * ```
 */
export function divZq(a: ArrayLike<number>, b: ArrayLike<number>): number[] {
  if (a.length !== b.length) throw new Error('Falcon512: polynomial sizes differ');
  const an = ntt(a);
  const bn = ntt(b);
  if (bn.some((v) => v === 0)) throw new Error('Falcon512: polynomial is not invertible mod q');
  return intt(an.map((v, i) => (v * invMod(bn[i])) % Q));
}

/**
 * Exact integer product in Z[x]/(x^n + 1). Only for small coefficients (NTRU equation check,
 * test reference): every partial sum must stay below 2^53.
 * @param {ArrayLike<number>} a the first polynomial
 * @param {ArrayLike<number>} b the second polynomial, of the same size
 * @returns {number[]} the exact product, not reduced mod q
 * @throws {Error} when the sizes differ
 * @example
 * ```typescript
 * const result = mulNegacyclicInt([1, 1, 0, 0], [1, 1, 0, 0]);
 * // result = [1, 2, 1, 0]
 * const result2 = mulNegacyclicInt([1, 0, 0, 1], [1, 0, 0, 1]);
 * // result2 = [1, 0, -1, 2]   (x^3 · x^3 = x^6 = -x^2)
 * ```
 */
export function mulNegacyclicInt(a: ArrayLike<number>, b: ArrayLike<number>): number[] {
  const n = a.length;
  if (b.length !== n) throw new Error('Falcon512: polynomial sizes differ');
  const r: number[] = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const ai = a[i];
    if (ai !== 0) {
      for (let j = 0; j < n; j++) {
        const k = i + j;
        if (k < n) r[k] += ai * b[j];
        else r[k - n] -= ai * b[j];
      }
    }
  }
  return r;
}

# Vendored `@noble/post-quantum` 0.7.1 — patch notes

## Origin

- Package: `@noble/post-quantum@0.7.1` (npm): `src/falcon.ts`, `src/ml-kem.ts`, `src/slh-dsa.ts`, `src/_crystals.ts`, `src/utils.ts`, `LICENSE` (MIT, Paul Miller).
- npm integrity: `sha512-+P9981IiAnVh+rmcubozzVwrEy3XsN/tMhTnvsjV9VDaYpOnNCqWqKo2FLWxbu92YHfjGIlE5XnW175UK+ln+Q==`
- Upstream repository: https://github.com/paulmillr/noble-post-quantum

## Why a vendored copy

Falcon's `HashToPoint` (SHAKE256) is hard-coded inside `genFalcon`. The S2morrow account contract
verifies signatures of a **Poseidon** hash point, so the signer must sign a hash point computed
outside noble. Version 0.7.1 has no hook for that. The patch mirrors what noble already offers for
ML-DSA (`ml_dsa*.internal` with `externalMu`). It is proposed upstream in
https://github.com/paulmillr/noble-post-quantum/pull/55.

`ml-kem.ts` (ML-KEM, FIPS 203) needs no patch. It is copied for the key exchange of `starknet/falcon` (the `mlkem`
namespace). So all the noble code of this entry point comes from one source, and ML-KEM reuses `_crystals.ts` and
`utils.ts`. It moves to the npm package together with Falcon.

`slh-dsa.ts` (SLH-DSA, FIPS 205) is copied for `starknet/slh-dsa`. The account type `'blake2s'` verifies
SLH-DSA-128s signatures built as the SHA2 instantiation of FIPS 205 (category 1), with BLAKE2s in place of SHA-256
and the full 32-byte ADRS. noble 0.7.1 builds its SHA2 variants with an internal factory, `genSha(h0, h1)`, that
takes the hash function as a parameter, but does not export it. So the copy adds the BLAKE2s variant next to the
SHA2 ones. The account type `'blake2s-tagged'` uses another variant, built as the SHAKE instantiation of FIPS 205,
with a tagged BLAKE2s-256 for each hash function and a 20-byte ADRS. Its hash functions are written in
`src/slh-dsa/taggedBlake2s.ts`, outside the copy: the copy only exports `gen`, the internal function that builds an
SLH-DSA from a set of hash functions. These two variants do not conform to FIPS 205: they are not proposed upstream.

## Changes (nothing else is modified)

1. Relative import specifiers `'./x.ts'` → `'./x'` (starknet.js uses extensionless relative imports, resolved by tsup and Jest).
2. A first line `/* eslint-disable -- … */` in the five `.ts` files: the lint rules of starknet.js do not apply to
   this copy, and `eslint --fix` must not rewrite it. Prettier skips the whole folder through `.prettierignore`, at the
   root of the repo.
3. New exported types `FalconInternalSignOpts` and `FalconInternal`, placed before the JSDoc of type `Falcon`; field
   `internal` added to type `Falcon`.
4. New `internal` object inside `genFalcon`, added to the returned API:
   - `internal.sign(hashPoint, secretKey, opts?)`: sampling loop of `signRaw` without nonce, SHAKE256
     hash-to-point and compression; returns the raw signed `s2`; draws its own 48-byte sampler seed
     (`opts.random` for tests only); throws after 1000 attempts (`opts.maxIterations`) instead of
     looping forever; validates the hash point (512 coefficients < q) and works on a copy.
   - `internal.verify(s2, hashPoint, publicKey)`: `verifyRaw` without decoding and hashing.
5. In `slh-dsa.ts`, after `SHA512_SIMPLE`: a constant `BLAKE2S_SIMPLE` (`isCompressed: false`,
   `getContext: genSha(blake2s, blake2s)`) and the export
   `slh_dsa_blake2s_128s = gen(PARAMS['128s'], BLAKE2S_SIMPLE)`. With it, an import of `blake2s` from
   `@noble/hashes/blake2.js`, and `typeof blake2s` added to the type `ShaType`. The other SLH-DSA variants do not
   change.
6. In `slh-dsa.ts`, `export` added before `function gen`, the internal factory that builds an SLH-DSA from its
   parameters and its hash functions. `src/slh-dsa/taggedBlake2s.ts` calls it for the account type
   `'blake2s-tagged'`. The function itself does not change.

`ml-kem.ts` has changes 1 and 2 only. `slh-dsa.ts` has changes 1, 2, 5 and 6.

## When this copy goes away

When noble publishes an equivalent API, `starknet/falcon` switches to the npm package, and `falcon.ts`, `ml-kem.ts`
and `_crystals.ts` are deleted from this folder. The steps are listed in the JSDoc of `src/falcon/engine/engine.ts`.
`slh-dsa.ts`, `utils.ts` and `LICENSE` stay: noble has no reason to publish the BLAKE2s variant of change 5.
`src/slh-dsa/taggedBlake2s.ts` needs only `gen` (change 6): if noble exports this factory one day, the file can use
it without other changes.

## Diff against upstream

```diff
--- upstream/_crystals.ts
+++ vendored/_crystals.ts
@@ -1,3 +1,4 @@
+/* eslint-disable -- vendored copy of @noble/post-quantum 0.7.1, kept as is: see PATCH.md */
 /**
  * Internal methods for lattice-based ML-KEM and ML-DSA.
  * @module
@@ -13,7 +14,7 @@
   getMask,
   type TArg,
   type TRet,
-} from './utils.ts';
+} from './utils';
 
 /** Extendable-output reader used by the CRYSTALS implementations. */
 export type XOF = (
--- upstream/falcon.ts
+++ vendored/falcon.ts
@@ -1,3 +1,4 @@
+/* eslint-disable -- vendored copy of @noble/post-quantum 0.7.1, kept as is: see PATCH.md */
 /**
  * Falcon pq-friendly signature algorithm.
  * Will change in backwards-incompatible way once FIPS-206 gets finalized.
@@ -22,7 +23,7 @@
   u32,
   u8,
 } from '@noble/hashes/utils.js';
-import { genCrystals, type TypedCons } from './_crystals.ts';
+import { genCrystals, type TypedCons } from './_crystals';
 import {
   baswap64If,
   type BytesCoderLen,
@@ -40,7 +41,7 @@
   validateVerOpts,
   SIG_OPT_KEYS,
   type VerOpts,
-} from './utils.ts';
+} from './utils';
 /*
 FIPS-206 would likely improve the situation with spec.
 
@@ -1289,10 +1290,26 @@
    */
   open(sig: Uint8Array, publicKey: Uint8Array, opts?: VerOpts): Uint8Array;
 };
+/** PATCH: options of `internal.sign` (tests only). */
+export type FalconInternalSignOpts = {
+  /** Sampler-seed source (48 bytes). Default: crypto.getRandomValues. */
+  random?: (bytesLength?: number) => Uint8Array;
+  /** Maximum sampling attempts before throwing. Default: 1000. */
+  maxIterations?: number;
+};
+/** PATCH: signing / verification of an externally computed hash point (like ml-dsa `internal`). */
+export type FalconInternal = {
+  /** Signs a hash point (N coefficients mod q); returns the raw signed s2 polynomial. */
+  sign(hashPoint: Uint16Array, secretKey: Uint8Array, opts?: FalconInternalSignOpts): Int16Array;
+  /** Checks that s2 is a valid signature of the hash point for the public key. */
+  verify(s2: Int16Array, hashPoint: Uint16Array, publicKey: Uint8Array): boolean;
+};
 /** Falcon detached-signature API with an attached-signature helper. */
 export type Falcon = Signer & {
   /** Attached-signature helper for the same Falcon parameter set. */
   attached: FalconAttached;
+  /** PATCH: external hash-point API. */
+  internal: FalconInternal;
 };
 
 function genFalcon(opts: FalconOpts): TRet<Falcon> {
@@ -2471,6 +2488,89 @@
       }
     },
   });
+  // PATCH (starknet.js-workshop pureTS): signing / verification of an externally computed hash
+  // point, mirroring ml-dsa `internal` + `externalMu`. See PATCH.md.
+  const INTERNAL_MAX_ITERATIONS = 1000;
+  const checkHashPoint = (hashPoint: TArg<Uint16Array>): void => {
+    if (!(hashPoint instanceof Uint16Array) || hashPoint.length !== N)
+      throw new Error(`hashPoint: expected Uint16Array(${N})`);
+    for (let i = 0; i < N; i++)
+      if (hashPoint[i] >= Q) throw new Error('hashPoint: coefficient out of range');
+  };
+  const internal: TRet<FalconInternal> = Object.freeze({
+    sign(
+      hashPoint: TArg<Uint16Array>,
+      sk: TArg<Uint8Array>,
+      internalOpts: TArg<FalconInternalSignOpts> = {}
+    ): TRet<Int16Array> {
+      checkHashPoint(hashPoint);
+      abytes(sk, secretKeyCoder.bytesLen, 'secretKey');
+      const rnd = (internalOpts.random ?? randomBytes) as FalconRandom;
+      const maxIterations = internalOpts.maxIterations ?? INTERNAL_MAX_ITERATIONS;
+      const hm = Uint16Array.from(hashPoint) as IPoly;
+      const seed = rnd(48);
+      abytes(seed, 48, 'seed');
+      try {
+        const [f, g, F] = secretKeyCoder.decode(sk);
+        try {
+          const G = completePrivate(f, g, F);
+          const b00 = floatPoly.FFT(floatPoly.convSmall(g));
+          const b01 = floatPoly.FFT(floatPoly.neg(floatPoly.convSmall(f)));
+          const b10 = floatPoly.FFT(floatPoly.convSmall(G));
+          const b11 = floatPoly.FFT(floatPoly.neg(floatPoly.convSmall(F)));
+          const sampler = new FFSampler(logn, seed, b00, b01, b10, b11);
+          const s2 = new Int16Array(N);
+          try {
+            for (let iteration = 0; iteration < maxIterations; iteration++) {
+              const { t0, t1 } = sampler.sample(hm);
+              const t2 = floatPoly.add(floatPoly.mul(t0, b00), floatPoly.mul(t1, b10));
+              const t3 = floatPoly.mul(t0, b01);
+              const t4 = floatPoly.iFFT(t2);
+              const t5 = floatPoly.iFFT(floatPoly.add(floatPoly.mul(t1, b11), t3));
+              const hn = N >> 1;
+              let sqn = 0;
+              for (let i = 0; i < hn; i++) {
+                sqn += (hm[i] - (Math.round(t4[i].re) | 0)) ** 2;
+                sqn += (hm[hn + i] - (Math.round(t4[i].im) | 0)) ** 2;
+                const z = -Math.round(t5[i].re);
+                sqn += z * z;
+                s2[i] = z & 0xffff;
+                const z2 = -Math.round(t5[i].im);
+                sqn += z2 * z2;
+                s2[i + hn] = z2 & 0xffff;
+              }
+              cleanCPoly(t0, t1, t2, t3, t4, t5);
+              if (sqn <= L2BOUND[logn]) return s2.slice() as TRet<Int16Array>;
+            }
+            throw new Error('internal.sign: no short signature found within the iteration cap');
+          } finally {
+            cleanBytes(s2);
+            sampler.destroy();
+            cleanCPoly(b00, b01, b10, b11);
+            cleanBytes(G);
+          }
+        } finally {
+          cleanBytes(f, g, F);
+        }
+      } finally {
+        cleanBytes(seed);
+      }
+    },
+    verify(
+      s2: TArg<Int16Array>,
+      hashPoint: TArg<Uint16Array>,
+      pk: TArg<Uint8Array>
+    ): boolean {
+      checkHashPoint(hashPoint);
+      if (!(s2 instanceof Int16Array) || s2.length !== N)
+        throw new Error(`s2: expected Int16Array(${N})`);
+      abytes(pk, publicKeyCoder.bytesLen, 'publicKey');
+      const h = intPoly.toMontgomery(intPoly.ntt(publicKeyCoder.decode(pk)));
+      const s1 = intPoly.intt(intPoly.mul(intPoly.ntt(signedCoder.decode(s2 as Int16Array)), h));
+      intPoly.sub(s1, hashPoint as IPoly);
+      return intPoly.isShort(signedCoder.encode(s1), s2 as Int16Array);
+    },
+  });
   const res = {
     info,
     lengths,
@@ -2479,6 +2579,7 @@
     getPublicKey,
     sign,
     verify,
+    internal,
   };
   (res as any).__test = tests;
   return Object.freeze(res);
--- upstream/ml-kem.ts
+++ vendored/ml-kem.ts
@@ -1,3 +1,4 @@
+/* eslint-disable -- vendored copy of @noble/post-quantum 0.7.1, kept as is: see PATCH.md */
 /**
  * ML-KEM: Module Lattice-based Key Encapsulation Mechanism from
  * [FIPS-203](https://csrc.nist.gov/pubs/fips/203/ipd). A.k.a. CRYSTALS-Kyber.
@@ -22,7 +23,7 @@
 /*! noble-post-quantum - MIT License (c) 2024 Paul Miller (paulmillr.com) */
 import { sha3_256, sha3_512, shake256 } from '@noble/hashes/sha3.js';
 import { type CHash, swap32IfBE, u32 } from '@noble/hashes/utils.js';
-import { genCrystals, type XOF, XOF128 } from './_crystals.ts';
+import { genCrystals, type XOF, XOF128 } from './_crystals';
 import {
   abytes,
   cleanBytes,
@@ -36,7 +37,7 @@
   type TArg,
   type TRet,
   vecCoder,
-} from './utils.ts';
+} from './utils';
 
 /** Key encapsulation mechanism interface */
 
--- upstream/utils.ts
+++ vendored/utils.ts
@@ -1,3 +1,4 @@
+/* eslint-disable -- vendored copy of @noble/post-quantum 0.7.1, kept as is: see PATCH.md */
 /**
  * Utilities for hex, bytearray and number handling.
  * @module
--- upstream/slh-dsa.ts
+++ vendored/slh-dsa.ts
@@ -1,3 +1,4 @@
+/* eslint-disable -- vendored copy of @noble/post-quantum 0.7.1, kept as is: see PATCH.md */
 /**
  * SLH-DSA: StateLess Hash-based Digital Signature Standard from
  * [FIPS-205](https://csrc.nist.gov/pubs/fips/205/ipd). A.k.a. Sphincs+ v3.1.
@@ -30,6 +31,7 @@
 import { hmac } from '@noble/hashes/hmac.js';
 import { bytesToNumberBE, numberToBytesBE } from '@noble/curves/utils.js';
 import { sha256, sha512 } from '@noble/hashes/sha2.js';
+import { blake2s } from '@noble/hashes/blake2.js';
 import { shake256 } from '@noble/hashes/sha3.js';
 import { concatBytes, createView, type CHash } from '@noble/hashes/utils.js';
 import {
@@ -51,7 +53,7 @@
   type TArg,
   type TRet,
   type VerOpts,
-} from './utils.ts';
+} from './utils';
 
 // Keys the internal SLH-DSA surface accepts. `context` is deliberately absent: the public
 // wrappers consume it when they format M' and must not forward it, because a key that is
@@ -227,7 +229,7 @@
  * and `getPublicKey(secretKey)` only extracts the embedded public key
  * instead of recomputing `PK.root`.
  */
-function gen(opts: SphincsOpts, hashOpts_: TArg<InternalSphincsHashOpts>): TRet<SphincsSigner> {
+export function gen(opts: SphincsOpts, hashOpts_: TArg<InternalSphincsHashOpts>): TRet<SphincsSigner> {
   const hashOpts = hashOpts_ as InternalSphincsHashOpts;
   const { N, W, H, D, K, A, securityLevel: securityLevel } = opts;
   const getContext = hashOpts.getContext(opts);
@@ -888,7 +890,7 @@
 export const slh_dsa_shake_256s: TRet<SphincsSigner> = /* @__PURE__ */ (() =>
   gen(PARAMS['256s'], SHAKE_SIMPLE))();
 
-type ShaType = typeof sha256 | typeof sha512;
+type ShaType = typeof sha256 | typeof sha512 | typeof blake2s;
 // FIPS 205 §11.2 SHA2 instantiation. The `h0` / `h1` split is intentional:
 // category-1 keeps everything on SHA-256, while category-3/5 keep `PRFaddr` / `thash1`
 // on SHA-256 but switch `PRFmsg`, `Hmsg`, and multi-block `thashN` to SHA-512.
@@ -1021,6 +1023,12 @@
   isCompressed: true,
   getContext: genSha(sha256, sha512),
 }))();
+const BLAKE2S_SIMPLE = /* @__PURE__ */ (() => ({
+  isCompressed: false,
+  getContext: genSha(blake2s, blake2s),
+}))();
+export const slh_dsa_blake2s_128s: TRet<SphincsSigner> = /* @__PURE__ */ (() =>
+  gen(PARAMS['128s'], BLAKE2S_SIMPLE))();
 
 /**
  * SLH-DSA-SHA2-128f: Table 2 row `n=16, h=66, d=22, h'=3, a=6, k=33, lg w=4, m=34`;
```

## SHA-256 of the upstream files

```
2af7f10e37bc0360503aab1a8b349759160cc22e2409e943542ac931905459a2  falcon.ts
774c5e295b0fc82ceb3999f1f8a37a845fb0a48326a4648c5224b9ea49f0823b  ml-kem.ts
51bbfa73d94edd9e0a7c20430def0d6c17c610f0d66045193304635542cd0a23  slh-dsa.ts
6fd3e3340618c4da1d1bcde76893beed5ea642274f874e8b25dfea4af13660ec  _crystals.ts
4d257a3f99c8ac0d6e74116086021e125de7d012a827e68af1f0a91b57034a02  utils.ts
```

## SHA-256 of the vendored files

Checked by `__tests__/utils/thirdParty/vendor.test.ts`. Regenerate this section after any intended change of a vendored file.

```
0dea4b70b40ca57e3cfe30186e3dbd245147fe4d83ac566e92e70203aac59034  LICENSE
ab0046303859b97176511aef7986295c10885380fbe1bf39f789183350b08ce7  _crystals.ts
56b7fba7b1ddabb87d7f48ad19cc712f9b5c1587938c468e5e40bd0aefc31759  falcon.ts
ba2ae6566f9b74a2b0f041ae24d1fd031686607edda5500f91e64d186b022580  ml-kem.ts
7716bd56867c8f376ee5d75c2177b9363e3e423573a53df8a1194fc33a75228a  slh-dsa.ts
d72471fb94efbe5fb4ce2b54a51874d7d5878e28167382be16b309d3be29cd96  utils.ts
```

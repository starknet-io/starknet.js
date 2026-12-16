# Type Alias: ECDSAOpts

> **ECDSAOpts** = `Partial`\<\{ `lowS`: `boolean`; `hmac`: `HmacFn`; `randomBytes`: (`bytesLength?`) => `TRet`\<`Uint8Array`\>; `bits2int`: (`bytes`) => `bigint`; `bits2int_modN`: (`bytes`) => `bigint`; \}\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:237

Options for ECDSA signatures over a Weierstrass curve.

* lowS: (default: true) whether produced or verified signatures occupy the
  low half of `ecdsaOpts.n`. Prevents malleability.
* hmac: (default: noble-hashes hmac) function, would be used to init hmac-drbg for k generation.
* randomBytes: (default: webcrypto os-level CSPRNG) custom method for fetching secure randomness.
* bits2int, bits2int_modN: used in sigs, sometimes overridden by curves. Custom hooks are
  treated as pure functions over validated bytes and MUST NOT mutate caller-owned buffers or
  closure-captured option bags. `bits2int_modN` must also return a canonical scalar in
  `[0..Point.Fn.ORDER-1]`.

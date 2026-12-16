# Type Alias: ECDSAVerifyOpts

> **ECDSAVerifyOpts** = `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:90

- `prehash`: (default: true) indicates whether to do sha256(message).
  When a custom hash is used, it must be set to `false`.
- `lowS`: (default: true) prohibits signatures with `sig.s >= CURVE.n/2n`.
  Compatible with BTC/ETH. Setting `lowS: false` allows to create malleable signatures,
  which is default openssl behavior.
  Non-malleable signatures can still be successfully verified in openssl.
- `format`: (default: 'compact') 'compact' or 'recovered' with recovery byte

## Properties

### prehash?

> `optional` **prehash?**: `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:92

Whether to hash the message before verification.

***

### lowS?

> `optional` **lowS?**: `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:94

Whether to reject high-S signatures.

***

### format?

> `optional` **format?**: [`ECDSASignatureFormat`](ECDSASignatureFormat.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:96

Signature encoding to accept.

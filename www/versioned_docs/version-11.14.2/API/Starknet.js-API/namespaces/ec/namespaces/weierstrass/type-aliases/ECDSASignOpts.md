# Type Alias: ECDSASignOpts

> **ECDSASignOpts** = `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:109

- `prehash`: (default: true) indicates whether to do sha256(message).
  When a custom hash is used, it must be set to `false`.
- `lowS`: (default: true) prohibits signatures with `sig.s >= CURVE.n/2n`.
  Compatible with BTC/ETH. Setting `lowS: false` allows to create malleable signatures,
  which is default openssl behavior.
  Non-malleable signatures can still be successfully verified in openssl.
- `format`: (default: 'compact') 'compact' or 'recovered' with recovery byte
- `extraEntropy`: (default: false) creates signatures with increased
  security, see [ECDSAExtraEntropy](ECDSAExtraEntropy.md)

## Properties

### prehash?

> `optional` **prehash?**: `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:111

Whether to hash the message before signing.

***

### lowS?

> `optional` **lowS?**: `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:113

Whether to normalize signatures into the low-S half-order.

***

### format?

> `optional` **format?**: [`ECDSASignatureFormat`](ECDSASignatureFormat.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:115

Signature encoding to produce.

***

### extraEntropy?

> `optional` **extraEntropy?**: [`ECDSAExtraEntropy`](ECDSAExtraEntropy.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:117

Optional hedging input for deterministic k generation.

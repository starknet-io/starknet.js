# Type Alias: ECDSARecoverOpts

> **ECDSARecoverOpts** = `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:77

- `prehash`: (default: true) indicates whether to do sha256(message).
  When a custom hash is used, it must be set to `false`.

## Properties

### prehash?

> `optional` **prehash?**: `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:79

Whether to hash the message before signature recovery.

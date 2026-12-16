# Function: ecdh()

> **ecdh**(`Point`, `ecdhOpts?`): [`ECDH`](../interfaces/ECDH.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:425

Sometimes users only need getPublicKey, getSharedSecret, and secret key handling.
This helper ensures no signature functionality is present. Less code, smaller bundle size.

## Parameters

### Point

[`WeierstrassPointCons`](../interfaces/WeierstrassPointCons.md)\<`bigint`\>

Weierstrass point constructor.

### ecdhOpts?

`TArg`\<\{ `randomBytes?`: (`bytesLength?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>; \}\>

Optional randomness helpers:
  - `randomBytes` (optional): Optional RNG override.

## Returns

[`ECDH`](../interfaces/ECDH.md)

ECDH helper namespace.

## Example

Sometimes users only need getPublicKey, getSharedSecret, and secret key handling.

```ts
import { ecdh } from '@noble/curves/abstract/weierstrass.js';
import { p256 } from '@noble/curves/nist.js';
const dh = ecdh(p256.Point);
const alice = dh.keygen();
const shared = dh.getSharedSecret(alice.secretKey, alice.publicKey);
```

# Function: ecdsa()

> **ecdsa**(`Point`, `hash`, `ecdsaOpts?`): [`ECDSA`](../interfaces/ECDSA.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:455

Creates ECDSA signing interface for given elliptic curve `Point` and `hash` function.

## Parameters

### Point

[`WeierstrassPointCons`](../interfaces/WeierstrassPointCons.md)\<`bigint`\>

created using [weierstrass](weierstrass.md) function

### hash

`TArg`\<`CHash`\>

used for 1) message prehash-ing 2) k generation in `sign`, using hmac_drbg(hash)

### ecdsaOpts?

`TArg`\<`Partial`\<\{ `lowS`: `boolean`; `hmac`: `HmacFn`; `randomBytes`: (`bytesLength?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>; `bits2int`: (`bytes`) => `bigint`; `bits2int_modN`: (`bytes`) => `bigint`; \}\>\>

rarely needed, see [ECDSAOpts](../type-aliases/ECDSAOpts.md):
  - `lowS`: Default low-S policy.
  - `hmac`: HMAC implementation used by RFC6979 DRBG.
  - `randomBytes`: Optional RNG override.
  - `bits2int`: Optional hash-to-int conversion override.
  - `bits2int_modN`: Optional hash-to-int-mod-n conversion override.

## Returns

[`ECDSA`](../interfaces/ECDSA.md)

ECDSA helper namespace.

## Example

Create an ECDSA signer/verifier bundle for one curve implementation.

```ts
import { ecdsa } from '@noble/curves/abstract/weierstrass.js';
import { p256 } from '@noble/curves/nist.js';
import { sha256 } from '@noble/hashes/sha2.js';
const p256ecdsa = ecdsa(p256.Point, sha256);
const { secretKey, publicKey } = p256ecdsa.keygen();
const msg = new TextEncoder().encode('hello noble');
const sig = p256ecdsa.sign(msg, secretKey);
const isValid = p256ecdsa.verify(sig, msg, publicKey);
```

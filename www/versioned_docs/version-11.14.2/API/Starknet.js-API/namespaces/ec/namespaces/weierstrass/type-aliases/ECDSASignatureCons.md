# Type Alias: ECDSASignatureCons()

> **ECDSASignatureCons** = [`ECDSASignature`](../interfaces/ECDSASignature.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:389

Constructor and decoding helpers for ECDSA signatures.

> **new ECDSASignatureCons**(`r`, `s`, `recovery?`): [`ECDSASignature`](../interfaces/ECDSASignature.md)

Create a signature from `r`, `s`, and an optional recovery bit.

## Parameters

### r

`bigint`

### s

`bigint`

### recovery?

`number`

## Returns

[`ECDSASignature`](../interfaces/ECDSASignature.md)

## Methods

### fromBytes()

> **fromBytes**(`bytes`, `format?`): [`ECDSASignature`](../interfaces/ECDSASignature.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:398

Decode a signature from bytes.

#### Parameters

##### bytes

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Encoded signature bytes.

##### format?

[`ECDSASignatureFormat`](ECDSASignatureFormat.md)

Signature encoding to parse.

#### Returns

[`ECDSASignature`](../interfaces/ECDSASignature.md)

Parsed signature.

***

### fromHex()

> **fromHex**(`hex`, `format?`): [`ECDSASignature`](../interfaces/ECDSASignature.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:405

Decode a signature from hex.

#### Parameters

##### hex

`string`

Encoded signature hex.

##### format?

[`ECDSASignatureFormat`](ECDSASignatureFormat.md)

Signature encoding to parse.

#### Returns

[`ECDSASignature`](../interfaces/ECDSASignature.md)

Parsed signature.

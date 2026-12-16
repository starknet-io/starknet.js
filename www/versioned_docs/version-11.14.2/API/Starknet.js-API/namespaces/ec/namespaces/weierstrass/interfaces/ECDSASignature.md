# Interface: ECDSASignature

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:349

Parsed ECDSA signature with helpers for recovery and re-encoding.

## Properties

### r

> `readonly` **r**: `bigint`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:351

Signature component `r`.

***

### s

> `readonly` **s**: `bigint`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:353

Signature component `s`.

***

### recovery?

> `readonly` `optional` **recovery?**: `number`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:355

Optional recovery bit for recoverable signatures.

## Methods

### addRecoveryBit()

> **addRecoveryBit**(`recovery`): `ECDSASignature` & `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:361

Return a copy of the signature with a recovery bit attached.

#### Parameters

##### recovery

`number`

Recovery bit to attach.

#### Returns

`ECDSASignature` & `object`

Signature with an attached recovery bit.

***

### hasHighS()

> **hasHighS**(): `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:368

Check whether the signature uses the high-S half-order.

#### Returns

`boolean`

Whether the signature uses the high-S half-order.

***

### recoverPublicKey()

> **recoverPublicKey**(`messageHash`): [`WeierstrassPoint`](WeierstrassPoint.md)\<`bigint`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:374

Recover the public key from the hashed message and recovery bit.

#### Parameters

##### messageHash

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Hashed message bytes.

#### Returns

[`WeierstrassPoint`](WeierstrassPoint.md)\<`bigint`\>

Recovered public-key point.

***

### toBytes()

> **toBytes**(`format?`): `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:380

Encode the signature into bytes.

#### Parameters

##### format?

`string`

Signature encoding to produce.

#### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Encoded signature bytes.

***

### toHex()

> **toHex**(`format?`): `string`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:386

Encode the signature into hex.

#### Parameters

##### format?

`string`

Signature encoding to produce.

#### Returns

`string`

Encoded signature hex.

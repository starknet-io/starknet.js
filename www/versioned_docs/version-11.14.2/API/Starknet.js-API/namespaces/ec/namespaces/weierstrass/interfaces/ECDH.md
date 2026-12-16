# Interface: ECDH

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:250

Elliptic Curve Diffie-Hellman helper namespace.

## Extended by

- [`ECDSA`](ECDSA.md)

## Properties

### keygen

> **keygen**: (`seed?`) => `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:256

Generate a secret/public key pair.

#### Parameters

##### seed?

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Optional seed material.

#### Returns

`object`

Secret/public key pair.

##### secretKey

> **secretKey**: `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

##### publicKey

> **publicKey**: `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

***

### getPublicKey

> **getPublicKey**: (`secretKey`, `isCompressed?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:266

Derive the public key from a secret key.

#### Parameters

##### secretKey

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Secret key bytes.

##### isCompressed?

`boolean`

Whether to emit compressed SEC1 bytes.

#### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Encoded public key.

***

### getSharedSecret

> **getSharedSecret**: (`secretKeyA`, `publicKeyB`, `isCompressed?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:274

Compute the shared secret point from a secret key and peer public key.

#### Parameters

##### secretKeyA

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Local secret key bytes.

##### publicKeyB

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Peer public key bytes.

##### isCompressed?

`boolean`

Whether to emit compressed SEC1 bytes.

#### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Encoded shared point.

***

### Point

> **Point**: [`WeierstrassPointCons`](WeierstrassPointCons.md)\<`bigint`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:276

Point constructor used by this ECDH instance.

***

### utils

> **utils**: `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:278

Validation and random-key helpers.

#### isValidSecretKey

> **isValidSecretKey**: (`secretKey`) => `boolean`

Check whether a secret key has the expected encoding.

##### Parameters

###### secretKey

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

##### Returns

`boolean`

#### isValidPublicKey

> **isValidPublicKey**: (`publicKey`, `isCompressed?`) => `boolean`

Check whether a public key decodes to a valid point.

##### Parameters

###### publicKey

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

###### isCompressed?

`boolean`

##### Returns

`boolean`

#### randomSecretKey

> **randomSecretKey**: (`seed?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Generate a valid random secret key.

##### Parameters

###### seed?

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

##### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

***

### lengths

> **lengths**: `CurveLengths`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:287

Byte lengths for keys and signatures exposed by this curve.

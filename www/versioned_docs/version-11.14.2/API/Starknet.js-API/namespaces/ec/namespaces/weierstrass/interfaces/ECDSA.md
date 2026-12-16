# Interface: ECDSA

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:293

ECDSA interface.
Only supported for prime fields, not Fp2 (extension fields).

## Extends

- [`ECDH`](ECDH.md)

## Properties

### sign

> **sign**: (`message`, `secretKey`, `opts?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:301

Sign a message with the given secret key.

#### Parameters

##### message

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Message bytes.

##### secretKey

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Secret key bytes.

##### opts?

`TArg`\<[`ECDSASignOpts`](../type-aliases/ECDSASignOpts.md)\>

Optional signing tweaks. See [ECDSASignOpts](../type-aliases/ECDSASignOpts.md).

#### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Encoded signature bytes.

***

### verify

> **verify**: (`signature`, `message`, `publicKey`, `opts?`) => `boolean`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:310

Verify a signature against a message and public key.

#### Parameters

##### signature

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Encoded signature bytes.

##### message

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Message bytes.

##### publicKey

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Encoded public key.

##### opts?

`TArg`\<[`ECDSAVerifyOpts`](../type-aliases/ECDSAVerifyOpts.md)\>

Optional verification tweaks. See [ECDSAVerifyOpts](../type-aliases/ECDSAVerifyOpts.md).

#### Returns

`boolean`

Whether the signature is valid.

***

### Signature

> **Signature**: [`ECDSASignatureCons`](../type-aliases/ECDSASignatureCons.md)

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:320

Signature constructor and parser helpers.

***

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

#### Inherited from

[`ECDH`](ECDH.md).[`keygen`](ECDH.md#keygen)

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

#### Inherited from

[`ECDH`](ECDH.md).[`getPublicKey`](ECDH.md#getpublickey)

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

#### Inherited from

[`ECDH`](ECDH.md).[`getSharedSecret`](ECDH.md#getsharedsecret)

***

### Point

> **Point**: [`WeierstrassPointCons`](WeierstrassPointCons.md)\<`bigint`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:276

Point constructor used by this ECDH instance.

#### Inherited from

[`ECDH`](ECDH.md).[`Point`](ECDH.md#point)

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

#### Inherited from

[`ECDH`](ECDH.md).[`utils`](ECDH.md#utils)

***

### lengths

> **lengths**: `CurveLengths`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:287

Byte lengths for keys and signatures exposed by this curve.

#### Inherited from

[`ECDH`](ECDH.md).[`lengths`](ECDH.md#lengths)

## Methods

### recoverPublicKey()

> **recoverPublicKey**(`signature`, `message`, `opts?`): `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:318

Recover the public key encoded into a recoverable signature.

#### Parameters

##### signature

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Recoverable signature bytes.

##### message

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Message bytes.

##### opts?

`TArg`\<[`ECDSARecoverOpts`](../type-aliases/ECDSARecoverOpts.md)\>

Optional recovery tweaks. See [ECDSARecoverOpts](../type-aliases/ECDSARecoverOpts.md).

#### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Encoded recovered public key.

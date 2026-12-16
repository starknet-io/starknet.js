# Type Alias: IDER

> **IDER** = `object`

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:21

DER helper namespace used by ECDSA signature parsing and encoding.

## Properties

### Err

> **Err**: *typeof* [`DERErr`](../classes/DERErr.md)

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:27

DER-specific error constructor.

#### Param

**m**

Error message.

#### Returns

DER-specific error instance.

***

### \_tlv

> **\_tlv**: `object`

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:29

Low-level tag-length-value helpers used by DER encoders.

#### encode

> **encode**: (`tag`, `data`) => `string`

Encode one TLV record.

##### Parameters

###### tag

`number`

ASN.1 tag byte.

###### data

`string`

Hex-encoded value payload.

##### Returns

`string`

Encoded TLV string.

#### decode()

> **decode**(`tag`, `data`): `object` & `object`

Decode one TLV record and return the value plus leftover bytes.

##### Parameters

###### tag

`number`

Expected ASN.1 tag byte.

###### data

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Remaining DER bytes.

##### Returns

`object` & `object`

Parsed value plus leftover bytes.

***

### \_int

> **\_int**: `object`

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:49

Positive-integer DER helpers used by ECDSA signature encoding.

#### encode()

> **encode**(`num`): `string`

Encode one positive bigint as a DER INTEGER.

##### Parameters

###### num

`bigint`

Positive integer to encode.

##### Returns

`string`

Encoded DER INTEGER.

#### decode()

> **decode**(`data`): `bigint`

Decode one DER INTEGER into a bigint.

##### Parameters

###### data

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

DER INTEGER bytes.

##### Returns

`bigint`

Decoded bigint.

## Methods

### toSig()

> **toSig**(`bytes`, `maxScalarBytes?`): `object`

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:69

Parse a DER signature into `{ r, s }`.

#### Parameters

##### bytes

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

DER signature bytes.

##### maxScalarBytes?

`number`

Optional maximum encoded byte length of each INTEGER.

#### Returns

`object`

Parsed signature components.

##### r

> **r**: `bigint`

##### s

> **s**: `bigint`

***

### hexFromSig()

> **hexFromSig**(`sig`): `string`

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:78

Encode `{ r, s }` as a DER signature.

#### Parameters

##### sig

Signature components.

###### r

`bigint`

###### s

`bigint`

#### Returns

`string`

DER-encoded signature hex.

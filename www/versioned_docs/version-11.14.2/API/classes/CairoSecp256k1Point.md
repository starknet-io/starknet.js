# Class: CairoSecp256k1Point

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:152](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L152)

A Cairo `core::starknet::secp256k1::Secp256k1Point` : a point on the secp256k1 curve, the one
Ethereum signs with.

A point is two 256-bit coordinates, x and y, and Cairo carries each of them as two 128-bit
limbs — so four felts in all, in the order `xLow, xHigh, yLow, yHigh`. The single number this
class accepts is the 512-bit concatenation `x || y`, x in the upper half : that is the shape an
uncompressed public key already has once its `04` prefix is dropped.

Both ways in are supported : one number, or the four limbs directly, in the order a call carries
them.

What the caller passes in is checked as soon as the point is built : it must be on the curve, or
be (0, 0), which stands for the point at infinity, since a contract refuses anything else. A
point read from a contract response is taken as it comes, without this check.

## Example

```typescript
// G, the generator of the curve, as one number : x in the upper 256 bits, y in the lower ones
const G =
  0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n;
const point = new CairoSecp256k1Point(G);
point.toStruct();
// { xLow: "0x29bfcdb2dce28d959f2815b16f81798", xHigh: "0x79be667ef9dcbbac55a06295ce870b07",
//   yLow: "0xfd17b448a68554199c47d08ffb10d4b8", yHigh: "0x483ada7726a3c4655da4fbfc0e1108a8" }

// the same point from its four limbs, as a call carries them
const same = new CairoSecp256k1Point(
  '0x29bfcdb2dce28d959f2815b16f81798',
  '0x79be667ef9dcbbac55a06295ce870b07',
  '0xfd17b448a68554199c47d08ffb10d4b8',
  '0x483ada7726a3c4655da4fbfc0e1108a8'
);
same.toBigInt() === G; // true

new CairoSecp256k1Point(1n); // x = 0, y = 1
// throws Error("Secp256k1Point: this point is not on the secp256k1 curve (y^2 must equal x^3 + 7 modulo p), so a contract would refuse it")
```

## Constructors

### Constructor

> **new CairoSecp256k1Point**(`input`): `CairoSecp256k1Point`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:210](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L210)

Build from the 512-bit number `x || y`, or from an object carrying the four limbs.

#### Parameters

##### input

`unknown`

#### Returns

`CairoSecp256k1Point`

### Constructor

> **new CairoSecp256k1Point**(`xLow`, `xHigh`, `yLow`, `yHigh`): `CairoSecp256k1Point`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:214](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L214)

Build from the four limbs, in the order a contract response returns them.

#### Parameters

##### xLow

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### xHigh

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### yLow

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### yHigh

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`CairoSecp256k1Point`

## Properties

### abiSelector

> `static` **abiSelector**: `"core::starknet::secp256k1::Secp256k1Point"` = `Literal.Secp256k1Point`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:205](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L205)

The abi type this class serializes.

#### Example

```typescript
const result = CairoSecp256k1Point.abiSelector;
// result = "core::starknet::secp256k1::Secp256k1Point"
```

***

### xLow

> **xLow**: `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:162](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L162)

The low 128 bits of the x coordinate.

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).xLow;
// result = 0x29bfcdb2dce28d959f2815b16f81798n
```

***

### xHigh

> **xHigh**: `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:173](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L173)

The high 128 bits of the x coordinate.

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).xHigh;
// result = 0x79be667ef9dcbbac55a06295ce870b07n
```

***

### yLow

> **yLow**: `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:184](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L184)

The low 128 bits of the y coordinate.

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).yLow;
// result = 0xfd17b448a68554199c47d08ffb10d4b8n
```

***

### yHigh

> **yHigh**: `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:195](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L195)

The high 128 bits of the y coordinate.

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).yHigh;
// result = 0x483ada7726a3c4655da4fbfc0e1108a8n
```

## Methods

### validate()

> `static` **validate**(`input`): `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:303](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L303)

Throw unless the value is a point that a contract accepts, and return it as a number.

The value must fit in 512 bits, and the point it stands for must be on the curve, or be (0, 0),
the point at infinity.

Unlike the other classes here this one gives the number back rather than returning nothing :
the constructor needs it, and computing it twice would mean splitting a 512-bit value twice.

#### Parameters

##### input

`unknown`

the 512-bit value to check

#### Returns

`bigint`

the value, once checked

#### Throws

when the value is null, undefined, text, `'0x'`, of an unread type, a decimal number, or outside [0, 2^512 - 1], or when the point is not on the curve

#### Example

```typescript
const result = CairoSecp256k1Point.validate(0n);
// result = 0n     (0, 0), the point at infinity
CairoSecp256k1Point.validate('0x1234');
// throws Error("Secp256k1Point: this point is not on the secp256k1 curve (y^2 must equal x^3 + 7 modulo p), so a contract would refuse it")
CairoSecp256k1Point.validate(SECP256K1_POINT_MAX + 1n);
// throws Error("input is bigger than SECP256K1_POINT_MAX")
CairoSecp256k1Point.validate('abc');
// throws Error("Invalid input: a Secp256k1Point cannot be built from text")
CairoSecp256k1Point.validate(1.5);
// throws Error("Invalid input: decimal numbers are not supported, only integers")
```

***

### validateProps()

> `static` **validateProps**(`xLow`, `xHigh`, `yLow`, `yHigh`): `object`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:356](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L356)

Throw unless the four limbs each fit in 128 bits and together make a point that a contract
accepts, and return them as numbers.

#### Parameters

##### xLow

[`BigNumberish`](../type-aliases/BigNumberish.md)

the low 128 bits of x

##### xHigh

[`BigNumberish`](../type-aliases/BigNumberish.md)

the high 128 bits of x

##### yLow

[`BigNumberish`](../type-aliases/BigNumberish.md)

the low 128 bits of y

##### yHigh

[`BigNumberish`](../type-aliases/BigNumberish.md)

the high 128 bits of y

#### Returns

`object`

the four limbs, checked

##### xLow

> **xLow**: `bigint`

##### xHigh

> **xHigh**: `bigint`

##### yLow

> **yLow**: `bigint`

##### yHigh

> **yHigh**: `bigint`

#### Throws

when a limb is null, undefined, text, `'0x'`, not a number, a decimal number, negative, or wider than 128 bits, or when the point is not on the curve

#### Example

```typescript
// G, the generator of the curve
const result = CairoSecp256k1Point.validateProps(
  '0x29bfcdb2dce28d959f2815b16f81798',
  '0x79be667ef9dcbbac55a06295ce870b07',
  '0xfd17b448a68554199c47d08ffb10d4b8',
  '0x483ada7726a3c4655da4fbfc0e1108a8'
);
// result = { xLow: 0x29bfcdb2dce28d959f2815b16f81798n, xHigh: 0x79be667ef9dcbbac55a06295ce870b07n,
//   yLow: 0xfd17b448a68554199c47d08ffb10d4b8n, yHigh: 0x483ada7726a3c4655da4fbfc0e1108a8n }
CairoSecp256k1Point.validateProps(1, 2, 3, 4);
// throws Error("Secp256k1Point: this point is not on the secp256k1 curve (y^2 must equal x^3 + 7 modulo p), so a contract would refuse it")
CairoSecp256k1Point.validateProps(1, 2, 3, 2n ** 128n);
// throws Error("yHigh must fit in 128 bits")
CairoSecp256k1Point.validateProps(1.5, 2, 3, 4);
// throws Error("xLow must be an integer")
CairoSecp256k1Point.validateProps('abc', 2, 3, 4);
// throws Error("xLow cannot be built from text")
```

***

### is()

> `static` **is**(`data`): `boolean`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:388](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L388)

Is this value a point that a contract accepts as a Secp256k1Point?

The non-throwing form of [CairoSecp256k1Point.validate](#validate), so it answers false for every
input that one refuses, whatever the reason.

#### Parameters

##### data

`any`

the value to test

#### Returns

`boolean`

true when the value fits in 512 bits and stands for a point on the curve, or for (0, 0)

#### Example

```typescript
const result = CairoSecp256k1Point.is(0n);
// result = true     (0, 0), the point at infinity
const result2 = CairoSecp256k1Point.is(SECP256K1_POINT_MAX);
// result2 = false   x is not smaller than p
```

***

### isAbiType()

> `static` **isAbiType**(`abiType`): `boolean`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:409](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L409)

Is this abi type the one this class serializes?

#### Parameters

##### abiType

`string`

the abi type to test

#### Returns

`boolean`

true for `core::starknet::secp256k1::Secp256k1Point`

#### Example

```typescript
const result = CairoSecp256k1Point.isAbiType('core::starknet::secp256k1::Secp256k1Point');
// result = true
const result2 = CairoSecp256k1Point.isAbiType('core::felt252');
// result2 = false
```

***

### factoryFromApiResponse()

> `static` **factoryFromApiResponse**(`responseIterator`): `CairoSecp256k1Point`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:429](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L429)

Read one point off a contract response, advancing the iterator past its four felts.

A response is read as it comes : each felt must fit in 128 bits, but the point is not checked
against the curve. What a node answers is taken as correct, and a contract can only return a
point on the curve, or (0, 0).

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this point

#### Returns

`CairoSecp256k1Point`

the point that was read

#### Throws

when the response ends before four felts, or when a felt does not fit in 128 bits

#### Example

```typescript
const response = ['0x0', '0x0', '0x1', '0x0'];
const result = CairoSecp256k1Point.factoryFromApiResponse(response.values()).toBigInt();
// result = 1n     not on the curve, and read all the same
```

***

### fromHex()

> `static` **fromHex**(`hexString`): `CairoSecp256k1Point`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:540](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L540)

Build from a hexadecimal string spelling the 512-bit value.

A shorter string is left-padded to the 128 hex digits a point occupies, so a small value is
read as a point whose upper limbs are zero. A longer one is refused rather than truncated.

#### Parameters

##### hexString

`string`

the value, 0x-prefixed or not, at most 128 hex digits

#### Returns

`CairoSecp256k1Point`

the point the string spells

#### Throws

when the string holds more than 128 hex digits, or when the point is not on the
curve

#### Example

```typescript
// G, the generator of the curve
const result = CairoSecp256k1Point.fromHex(
  '0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8'
).xHigh;
// result = 0x79be667ef9dcbbac55a06295ce870b07n
const result2 = CairoSecp256k1Point.fromHex('0x0').toApiRequest();
// result2 = ["0", "0", "0", "0"]     left-padded to 128 hex digits : (0, 0), the point at infinity
CairoSecp256k1Point.fromHex('0x1'); // x = 0, y = 1
// throws Error("Secp256k1Point: this point is not on the secp256k1 curve (y^2 must equal x^3 + 7 modulo p), so a contract would refuse it")
```

***

### toBigInt()

> **toBigInt**(): `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:459](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L459)

The point as the single 512-bit number `x || y`.

The inverse of what the constructor does with one number, so a point built that way comes back
unchanged.

#### Returns

`bigint`

the two coordinates concatenated, x in the upper 256 bits

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).toBigInt() === G;
// result = true
const result2 = new CairoSecp256k1Point(0, 0, 0, 0).toBigInt();
// result2 = 0n     (0, 0), the point at infinity
```

***

### toStruct()

> **toStruct**(): [`Secp256k1PointStruct`](../interfaces/Secp256k1PointStruct.md)

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:476](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L476)

The four limbs as hexadecimal strings.

#### Returns

[`Secp256k1PointStruct`](../interfaces/Secp256k1PointStruct.md)

the limbs, each 0x-prefixed and unpadded

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).toStruct();
// result = { xLow: "0x29bfcdb2dce28d959f2815b16f81798", xHigh: "0x79be667ef9dcbbac55a06295ce870b07",
//   yLow: "0xfd17b448a68554199c47d08ffb10d4b8", yHigh: "0x483ada7726a3c4655da4fbfc0e1108a8" }
```

***

### toHexString()

> **toHexString**(): `string`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:494](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L494)

The point in hexadecimal, without padding.

#### Returns

`string`

the 512-bit value as a 0x-prefixed hex string

#### Example

```typescript
const result = new CairoSecp256k1Point(0n).toHexString();
// result = "0x0"     (0, 0), the point at infinity
```

***

### toApiRequest()

> **toApiRequest**(): `string`[]

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:509](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L509)

Serialize to the four felts a contract call carries.

#### Returns

`string`[]

the limbs as decimal strings, `[xLow, xHigh, yLow, yHigh]`, flagged as compiled

#### Example

```typescript
// G, the generator of the curve, as in the example of the class
const result = new CairoSecp256k1Point(G).toApiRequest();
// result = ["3468390537006497937951914270391801752", "161825202758953104525843685720298294023",
//   "336417762351022071123394393598455764152", "96009999919712310848645357523629574312"]
```

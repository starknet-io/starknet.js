# Class: CairoUint16

Defined in: [src/utils/cairoDataTypes/uint16.ts:30](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L30)

A Cairo `core::integer::u16` : a whole number in [0, 65535], carried in one felt252.

The value is kept as a bigint, so the shape of the input does not survive — `24930`,
`'24930'` and `'0x6162'` give the same u16. A string that reads as text rather than as a
number is taken for its UTF-8 bytes, which is why `'ab'` is 24930 and not a rejected input.

An already built instance is **not** an accepted input : handed back to the constructor it is
seen as an object and refused. Inside the library it is `unwrapCairoScalar` that reduces an
instance to its number before an abi slot receives it.

## Example

```typescript
// the same value, reached four ways
new CairoUint16(24930).toBigInt(); //     24930n
new CairoUint16('24930').toBigInt(); //   24930n
new CairoUint16('0x6162').toBigInt(); // 24930n
new CairoUint16('ab').toBigInt(); //    24930n     the UTF-8 bytes of the text
```

## Constructors

### Constructor

> **new CairoUint16**(`data`): `CairoUint16`

Defined in: [src/utils/cairoDataTypes/uint16.ts:65](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L65)

Build from a number, a string or a boolean, refusing anything out of the u16 range.

A string is read as a number when it spells one — decimal or hexadecimal — and as UTF-8 text
otherwise. Text therefore only fits here up to 2 ASCII characters : one more already
makes a number past 65535.

#### Parameters

##### data

`unknown`

the value to carry, within [0, 65535]

#### Returns

`CairoUint16`

#### Throws

when the value is null, undefined, an object, a decimal number, `'0x'`, or out of range

#### Example

```typescript
const result = new CairoUint16('ab').toApiRequest();
// result = ["24930"]
```

## Properties

### abiSelector

> `static` **abiSelector**: `string` = `'core::integer::u16'`

Defined in: [src/utils/cairoDataTypes/uint16.ts:49](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L49)

The abi type this class serializes.

#### Example

```typescript
const result = CairoUint16.abiSelector;
// result = "core::integer::u16"
```

***

### data

> **data**: `bigint`

Defined in: [src/utils/cairoDataTypes/uint16.ts:39](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L39)

The value, always as a bigint.

#### Example

```typescript
const result = new CairoUint16('0x6162').data;
// result = 24930n
```

## Methods

### \_\_processData()

> `static` **\_\_processData**(`data`): `bigint`

Defined in: [src/utils/cairoDataTypes/uint16.ts:85](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L85)

Turn an accepted input into its number, before the range is checked.

Nothing here refuses a value : `validate` is what reads this number and decides. So an input
far outside the u16 range comes back untouched rather than raising.

#### Parameters

##### data

`unknown`

the value to convert

#### Returns

`bigint`

the number the input spells, of whatever size

#### Example

```typescript
const result = CairoUint16.__processData('ab');
// result = 24930n
const result2 = CairoUint16.__processData('abc');
// result2 = 6382179n     (past the u16 range, and returned all the same)
```

***

### validate()

> `static` **validate**(`data`): `void`

Defined in: [src/utils/cairoDataTypes/uint16.ts:165](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L165)

Throw unless the value can be carried by a u16.

Five things are refused, each with its own message : a null or undefined value, an object or
an array, a number with a decimal part, `'0x'`, and a value outside [0, 65535]. A text string reaches
that last check as the number its bytes spell, so `'abc'` is refused for being out of range.

#### Parameters

##### data

`unknown`

the value to check

#### Returns

`void`

#### Throws

when the value is null, undefined, an object, a decimal number, `'0x'`, or out of range

#### Example

```typescript
CairoUint16.validate(300); // passes
CairoUint16.validate(65536);
// throws Error("Value is out of u16 range [0, 65535]")
```

***

### is()

> `static` **is**(`data`): `boolean`

Defined in: [src/utils/cairoDataTypes/uint16.ts:196](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L196)

Can this value be carried by a u16?

The non-throwing form of [CairoUint16.validate](#validate), so it answers false for every input that
one refuses, whatever the reason.

#### Parameters

##### data

`unknown`

the value to test

#### Returns

`boolean`

true when the value fits in a u16

#### Example

```typescript
const result = CairoUint16.is('ab');
// result = true     (24930, the UTF-8 bytes of the text)
const result2 = CairoUint16.is('abc');
// result2 = false   (6382179, past the u16 range)
```

***

### isAbiType()

> `static` **isAbiType**(`abiType`): `boolean`

Defined in: [src/utils/cairoDataTypes/uint16.ts:217](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L217)

Is this abi type the one this class serializes?

#### Parameters

##### abiType

`string`

the abi type to test

#### Returns

`boolean`

true for `core::integer::u16`

#### Example

```typescript
const result = CairoUint16.isAbiType('core::integer::u16');
// result = true
const result2 = CairoUint16.isAbiType('core::felt252');
// result2 = false
```

***

### factoryFromApiResponse()

> `static` **factoryFromApiResponse**(`responseIterator`): `CairoUint16`

Defined in: [src/utils/cairoDataTypes/uint16.ts:235](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L235)

Read one u16 off a contract response, advancing the iterator past it.

The felts a node returns are hex strings, and one is consumed per call, so successive calls
read successive return values.

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this u16

#### Returns

`CairoUint16`

the u16 that was read

#### Example

```typescript
const response = ['0x12c'];
const result = CairoUint16.factoryFromApiResponse(response.values()).toBigInt();
// result = 300n
```

***

### toApiRequest()

> **toApiRequest**(): `string`[]

Defined in: [src/utils/cairoDataTypes/uint16.ts:102](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L102)

Serialize to the single felt a contract call carries.

#### Returns

`string`[]

one decimal-string felt, flagged as compiled

#### Example

```typescript
const result = new CairoUint16(300).toApiRequest();
// result = ["300"]
```

***

### toBigInt()

> **toBigInt**(): `bigint`

Defined in: [src/utils/cairoDataTypes/uint16.ts:115](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L115)

The value as a number.

#### Returns

`bigint`

the number this u16 holds

#### Example

```typescript
const result = new CairoUint16(65535).toBigInt();
// result = 65535n
```

***

### decodeUtf8()

> **decodeUtf8**(): `string`

Defined in: [src/utils/cairoDataTypes/uint16.ts:131](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L131)

Read the value back as the UTF-8 text its bytes spell.

Only a value that was text to begin with comes back as readable text. Any other number is
decoded all the same, and what it gives is whatever its bytes happen to mean.

#### Returns

`string`

the bytes decoded as UTF-8

#### Example

```typescript
const result = new CairoUint16('ab').decodeUtf8();
// result = "ab"
```

***

### toHexString()

> **toHexString**(): `string`

Defined in: [src/utils/cairoDataTypes/uint16.ts:146](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/uint16.ts#L146)

The value in hexadecimal, without padding.

#### Returns

`string`

the number as a 0x-prefixed hex string

#### Example

```typescript
const result = new CairoUint16(300).toHexString();
// result = "0x12c"
const result2 = new CairoUint16(0).toHexString();
// result2 = "0x0"     (one digit, not "0x00")
```

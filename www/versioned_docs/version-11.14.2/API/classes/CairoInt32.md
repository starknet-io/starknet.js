# Class: CairoInt32

Defined in: [src/utils/cairoDataTypes/int32.ts:39](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L39)

A Cairo `core::integer::i32` : a whole number in [-2147483648, 2147483647], carried in one felt252.

The value is kept as a bigint, so the shape of the input does not survive — `1633837924`,
`'1633837924'` and `'0x61626364'` give the same i32. A string that reads as text rather than as a
number is taken for its UTF-8 bytes, which is why `'abcd'` is 1633837924 and not a rejected input.

A minus sign in front of a number is read as a sign, not as text : `'-5'` is -5, as `-5` and
`-5n` are. Only the signed integers read a string this way — for every other type, `'-5'` is
text, encoded or refused as such.

An already built instance is **not** an accepted input : handed back to the constructor it is
seen as an object and refused. Inside the library it is `unwrapCairoScalar` that reduces an
instance to its number before an abi slot receives it.

## Example

```typescript
// the same value, reached four ways
new CairoInt32(1633837924).toBigInt(); //     1633837924n
new CairoInt32('1633837924').toBigInt(); //   1633837924n
new CairoInt32('0x61626364').toBigInt(); // 1633837924n
new CairoInt32('abcd').toBigInt(); //    1633837924n     the UTF-8 bytes of the text

// a negative value, reached three ways
new CairoInt32(-5).toBigInt(); //     -5n
new CairoInt32('-5').toBigInt(); //   -5n
new CairoInt32('-0x5').toBigInt(); // -5n     a sign, not the text "-0x5"
```

## Constructors

### Constructor

> **new CairoInt32**(`data`): `CairoInt32`

Defined in: [src/utils/cairoDataTypes/int32.ts:76](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L76)

Build from a number, a string or a boolean, refusing anything out of the i32 range.

A string is read as a number when it spells one — decimal or hexadecimal, with or without a
leading minus sign — and as UTF-8 text otherwise. Text therefore only fits here up to 4 ASCII
characters : one more already makes a number past 2147483647.

#### Parameters

##### data

`unknown`

the value to carry, within [-2147483648, 2147483647]

#### Returns

`CairoInt32`

#### Throws

when the value is null, undefined, an object, a decimal number, `'0x'`, or out of range

#### Example

```typescript
const result = new CairoInt32('abcd').toApiRequest();
// result = ["1633837924"]
const result2 = new CairoInt32('-5').toApiRequest();
// result2 = ["3618502788666131213697322783095070105623107215331596699973092056135872020476"]
```

## Properties

### abiSelector

> `static` **abiSelector**: `string` = `'core::integer::i32'`

Defined in: [src/utils/cairoDataTypes/int32.ts:58](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L58)

The abi type this class serializes.

#### Example

```typescript
const result = CairoInt32.abiSelector;
// result = "core::integer::i32"
```

***

### data

> **data**: `bigint`

Defined in: [src/utils/cairoDataTypes/int32.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L48)

The value, always as a bigint.

#### Example

```typescript
const result = new CairoInt32('0x61626364').data;
// result = 1633837924n
```

## Methods

### \_\_processData()

> `static` **\_\_processData**(`data`): `bigint`

Defined in: [src/utils/cairoDataTypes/int32.ts:101](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L101)

Turn an accepted input into its number, before the range is checked.

Nothing here refuses a value : `validate` is what reads this number and decides. So an input
far outside the i32 range comes back untouched rather than raising.

A minus sign in front of a number makes it negative rather than text : `'-5'` and `'-0x5'` are
both -5. This holds for the signed integers only — for any other type, such a string is text.

#### Parameters

##### data

`unknown`

the value to convert

#### Returns

`bigint`

the number the input spells, of whatever size

#### Example

```typescript
const result = CairoInt32.__processData('abcd');
// result = 1633837924n
const result2 = CairoInt32.__processData('abcde');
// result2 = 418262508645n     (past the i32 range, and returned all the same)
const result3 = CairoInt32.__processData('-0x5');
// result3 = -5n     (a negative number, not the text "-0x5")
```

***

### validate()

> `static` **validate**(`data`): `void`

Defined in: [src/utils/cairoDataTypes/int32.ts:204](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L204)

Throw unless the value can be carried by an i32.

Five things are refused, each with its own message : a null or undefined value, an object or
an array, a number with a decimal part, `'0x'`, and a value outside [-2147483648, 2147483647]. A text string reaches
that last check as the number its bytes spell, so `'abcde'` is refused for being out of range.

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
CairoInt32.validate(70000); // passes
CairoInt32.validate(2147483648);
// throws Error("Value is out of i32 range [-2147483648, 2147483647]")
```

***

### is()

> `static` **is**(`data`): `boolean`

Defined in: [src/utils/cairoDataTypes/int32.ts:235](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L235)

Can this value be carried by an i32?

The non-throwing form of [CairoInt32.validate](#validate), so it answers false for every input that
one refuses, whatever the reason.

#### Parameters

##### data

`unknown`

the value to test

#### Returns

`boolean`

true when the value fits in an i32

#### Example

```typescript
const result = CairoInt32.is('abcd');
// result = true     (1633837924, the UTF-8 bytes of the text)
const result2 = CairoInt32.is('abcde');
// result2 = false   (418262508645, past the i32 range)
```

***

### isAbiType()

> `static` **isAbiType**(`abiType`): `boolean`

Defined in: [src/utils/cairoDataTypes/int32.ts:256](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L256)

Is this abi type the one this class serializes?

#### Parameters

##### abiType

`string`

the abi type to test

#### Returns

`boolean`

true for `core::integer::i32`

#### Example

```typescript
const result = CairoInt32.isAbiType('core::integer::i32');
// result = true
const result2 = CairoInt32.isAbiType('core::felt252');
// result2 = false
```

***

### factoryFromApiResponse()

> `static` **factoryFromApiResponse**(`responseIterator`): `CairoInt32`

Defined in: [src/utils/cairoDataTypes/int32.ts:275](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L275)

Read one i32 off a contract response, advancing the iterator past it.

The felts a node returns are hex strings, and one is consumed per call, so successive calls
read successive return values. A felt past half the prime is a negative number
written as its field element, and is brought back below zero here.

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this i32

#### Returns

`CairoInt32`

the i32 that was read

#### Example

```typescript
const response = ['0x11170'];
const result = CairoInt32.factoryFromApiResponse(response.values()).toBigInt();
// result = 70000n
```

***

### toApiRequest()

> **toApiRequest**(): `string`[]

Defined in: [src/utils/cairoDataTypes/int32.ts:128](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L128)

Serialize to the single felt a contract call carries.

A negative value goes out as its field element, `PRIME + value`, which is what Cairo reads
back as the negative number.

#### Returns

`string`[]

one decimal-string felt, flagged as compiled

#### Example

```typescript
const result = new CairoInt32(70000).toApiRequest();
// result = ["70000"]
const result2 = new CairoInt32(-70000).toApiRequest();
// result2 = ["3618502788666131213697322783095070105623107215331596699973092056135871950481"]
```

***

### toBigInt()

> **toBigInt**(): `bigint`

Defined in: [src/utils/cairoDataTypes/int32.ts:141](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L141)

The value as a number.

#### Returns

`bigint`

the number this i32 holds, negative included

#### Example

```typescript
const result = new CairoInt32(-70000).toBigInt();
// result = -70000n
```

***

### decodeUtf8()

> **decodeUtf8**(): `string`

Defined in: [src/utils/cairoDataTypes/int32.ts:159](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L159)

Read the value back as the UTF-8 text its bytes spell.

Only a value that was text to begin with comes back as readable text. Any other number is
decoded all the same, and what it gives is whatever its bytes happen to mean — a
negative value is first wrapped to its two's complement, which rarely spells valid UTF-8 and
so comes back as replacement characters.

#### Returns

`string`

the bytes decoded as UTF-8

#### Example

```typescript
const result = new CairoInt32('abcd').decodeUtf8();
// result = "abcd"
```

***

### toHexString()

> **toHexString**(): `string`

Defined in: [src/utils/cairoDataTypes/int32.ts:179](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int32.ts#L179)

The value in hexadecimal, without padding.

A negative value has no hexadecimal form of its own here : it is written as its field element,
`PRIME + value`, the positive number Cairo actually carries.

#### Returns

`string`

the number as a 0x-prefixed hex string

#### Example

```typescript
const result = new CairoInt32(70000).toHexString();
// result = "0x11170"
const result2 = new CairoInt32(-70000).toHexString();
// result2 = "0x800000000000010fffffffffffffffffffffffffffffffffffffffffffeee91"
```

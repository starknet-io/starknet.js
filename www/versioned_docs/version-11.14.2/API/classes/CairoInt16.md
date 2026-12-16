# Class: CairoInt16

Defined in: [src/utils/cairoDataTypes/int16.ts:39](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L39)

A Cairo `core::integer::i16` : a whole number in [-32768, 32767], carried in one felt252.

The value is kept as a bigint, so the shape of the input does not survive — `24930`,
`'24930'` and `'0x6162'` give the same i16. A string that reads as text rather than as a
number is taken for its UTF-8 bytes, which is why `'ab'` is 24930 and not a rejected input.

A minus sign in front of a number is read as a sign, not as text : `'-5'` is -5, as `-5` and
`-5n` are. Only the signed integers read a string this way — for every other type, `'-5'` is
text, encoded or refused as such.

An already built instance is **not** an accepted input : handed back to the constructor it is
seen as an object and refused. Inside the library it is `unwrapCairoScalar` that reduces an
instance to its number before an abi slot receives it.

## Example

```typescript
// the same value, reached four ways
new CairoInt16(24930).toBigInt(); //     24930n
new CairoInt16('24930').toBigInt(); //   24930n
new CairoInt16('0x6162').toBigInt(); // 24930n
new CairoInt16('ab').toBigInt(); //    24930n     the UTF-8 bytes of the text

// a negative value, reached three ways
new CairoInt16(-5).toBigInt(); //     -5n
new CairoInt16('-5').toBigInt(); //   -5n
new CairoInt16('-0x5').toBigInt(); // -5n     a sign, not the text "-0x5"
```

## Constructors

### Constructor

> **new CairoInt16**(`data`): `CairoInt16`

Defined in: [src/utils/cairoDataTypes/int16.ts:76](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L76)

Build from a number, a string or a boolean, refusing anything out of the i16 range.

A string is read as a number when it spells one — decimal or hexadecimal, with or without a
leading minus sign — and as UTF-8 text otherwise. Text therefore only fits here up to 2 ASCII
characters : one more already makes a number past 32767.

#### Parameters

##### data

`unknown`

the value to carry, within [-32768, 32767]

#### Returns

`CairoInt16`

#### Throws

when the value is null, undefined, an object, a decimal number, `'0x'`, or out of range

#### Example

```typescript
const result = new CairoInt16('ab').toApiRequest();
// result = ["24930"]
const result2 = new CairoInt16('-5').toApiRequest();
// result2 = ["3618502788666131213697322783095070105623107215331596699973092056135872020476"]
```

## Properties

### abiSelector

> `static` **abiSelector**: `string` = `'core::integer::i16'`

Defined in: [src/utils/cairoDataTypes/int16.ts:58](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L58)

The abi type this class serializes.

#### Example

```typescript
const result = CairoInt16.abiSelector;
// result = "core::integer::i16"
```

***

### data

> **data**: `bigint`

Defined in: [src/utils/cairoDataTypes/int16.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L48)

The value, always as a bigint.

#### Example

```typescript
const result = new CairoInt16('0x6162').data;
// result = 24930n
```

## Methods

### \_\_processData()

> `static` **\_\_processData**(`data`): `bigint`

Defined in: [src/utils/cairoDataTypes/int16.ts:101](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L101)

Turn an accepted input into its number, before the range is checked.

Nothing here refuses a value : `validate` is what reads this number and decides. So an input
far outside the i16 range comes back untouched rather than raising.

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
const result = CairoInt16.__processData('ab');
// result = 24930n
const result2 = CairoInt16.__processData('abc');
// result2 = 6382179n     (past the i16 range, and returned all the same)
const result3 = CairoInt16.__processData('-0x5');
// result3 = -5n     (a negative number, not the text "-0x5")
```

***

### validate()

> `static` **validate**(`data`): `void`

Defined in: [src/utils/cairoDataTypes/int16.ts:204](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L204)

Throw unless the value can be carried by an i16.

Five things are refused, each with its own message : a null or undefined value, an object or
an array, a number with a decimal part, `'0x'`, and a value outside [-32768, 32767]. A text string reaches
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
CairoInt16.validate(300); // passes
CairoInt16.validate(32768);
// throws Error("Value is out of i16 range [-32768, 32767]")
```

***

### is()

> `static` **is**(`data`): `boolean`

Defined in: [src/utils/cairoDataTypes/int16.ts:235](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L235)

Can this value be carried by an i16?

The non-throwing form of [CairoInt16.validate](#validate), so it answers false for every input that
one refuses, whatever the reason.

#### Parameters

##### data

`unknown`

the value to test

#### Returns

`boolean`

true when the value fits in an i16

#### Example

```typescript
const result = CairoInt16.is('ab');
// result = true     (24930, the UTF-8 bytes of the text)
const result2 = CairoInt16.is('abc');
// result2 = false   (6382179, past the i16 range)
```

***

### isAbiType()

> `static` **isAbiType**(`abiType`): `boolean`

Defined in: [src/utils/cairoDataTypes/int16.ts:256](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L256)

Is this abi type the one this class serializes?

#### Parameters

##### abiType

`string`

the abi type to test

#### Returns

`boolean`

true for `core::integer::i16`

#### Example

```typescript
const result = CairoInt16.isAbiType('core::integer::i16');
// result = true
const result2 = CairoInt16.isAbiType('core::felt252');
// result2 = false
```

***

### factoryFromApiResponse()

> `static` **factoryFromApiResponse**(`responseIterator`): `CairoInt16`

Defined in: [src/utils/cairoDataTypes/int16.ts:275](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L275)

Read one i16 off a contract response, advancing the iterator past it.

The felts a node returns are hex strings, and one is consumed per call, so successive calls
read successive return values. A felt past half the prime is a negative number
written as its field element, and is brought back below zero here.

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this i16

#### Returns

`CairoInt16`

the i16 that was read

#### Example

```typescript
const response = ['0x12c'];
const result = CairoInt16.factoryFromApiResponse(response.values()).toBigInt();
// result = 300n
```

***

### toApiRequest()

> **toApiRequest**(): `string`[]

Defined in: [src/utils/cairoDataTypes/int16.ts:128](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L128)

Serialize to the single felt a contract call carries.

A negative value goes out as its field element, `PRIME + value`, which is what Cairo reads
back as the negative number.

#### Returns

`string`[]

one decimal-string felt, flagged as compiled

#### Example

```typescript
const result = new CairoInt16(300).toApiRequest();
// result = ["300"]
const result2 = new CairoInt16(-300).toApiRequest();
// result2 = ["3618502788666131213697322783095070105623107215331596699973092056135872020181"]
```

***

### toBigInt()

> **toBigInt**(): `bigint`

Defined in: [src/utils/cairoDataTypes/int16.ts:141](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L141)

The value as a number.

#### Returns

`bigint`

the number this i16 holds, negative included

#### Example

```typescript
const result = new CairoInt16(-300).toBigInt();
// result = -300n
```

***

### decodeUtf8()

> **decodeUtf8**(): `string`

Defined in: [src/utils/cairoDataTypes/int16.ts:159](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L159)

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
const result = new CairoInt16('ab').decodeUtf8();
// result = "ab"
```

***

### toHexString()

> **toHexString**(): `string`

Defined in: [src/utils/cairoDataTypes/int16.ts:179](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/int16.ts#L179)

The value in hexadecimal, without padding.

A negative value has no hexadecimal form of its own here : it is written as its field element,
`PRIME + value`, the positive number Cairo actually carries.

#### Returns

`string`

the number as a 0x-prefixed hex string

#### Example

```typescript
const result = new CairoInt16(300).toHexString();
// result = "0x12c"
const result2 = new CairoInt16(-300).toHexString();
// result2 = "0x800000000000010fffffffffffffffffffffffffffffffffffffffffffffed5"
```

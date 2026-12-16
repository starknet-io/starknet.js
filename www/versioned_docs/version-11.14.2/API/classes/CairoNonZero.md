# Class: CairoNonZero

Defined in: [src/utils/cairoDataTypes/nonZero.ts:50](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L50)

A Cairo `core::zeroable::NonZero::<T>` : a value of type `T` that is guaranteed not to be zero.

It adds nothing to the wire — a `NonZero<u8>` is the felt a `u8` is. Its whole job is the check
it performs while being built, which is why a contract can then divide by it without a guard.

Only the types Cairo allows are accepted : the unsigned integers up to `u256`, and `felt252`.

## Example

```typescript
const nonZero = new CairoNonZero(2, 'core::zeroable::NonZero::<core::integer::u8>', cairoTypeStrategy);
nonZero.toApiRequest(); //                  ["2"]     no wrapper felt
nonZero.decompose(cairoTypeStrategy); //    2n
```

## Constructors

### Constructor

> **new CairoNonZero**(`content`, `type`, `parsingStrategy`): `CairoNonZero`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:112](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L112)

Build a non-zero value, from what a caller passed or from the felts of a response.

A value given raw is built as the wrapped type and then checked against zero. A value already
built is taken as it stands, and a response is read as the wrapped type would be — in neither
case is zero rejected, since what a node answers is not the caller's mistake to catch.

#### Parameters

##### content

`unknown`

the value, an instance already built, or the response iterator

##### type

`string`

the abi type, `core::zeroable::NonZero::<T>`

##### parsingStrategy

[`AllowArray`](../type-aliases/AllowArray.md)\<[`CairoTypeStrategy`](../type-aliases/CairoTypeStrategy.md)\>

how to build the value

#### Returns

`CairoNonZero`

#### Throws

when the type is not a NonZero, when the wrapped type is one Cairo does not
allow there, or when a value given raw is zero

#### Example

```typescript
const type = 'core::zeroable::NonZero::<core::integer::u8>';
new CairoNonZero(2, type, cairoTypeStrategy).toApiRequest(); //  ["2"]
new CairoNonZero(['0x9'].values(), type, cairoTypeStrategy).toApiRequest(); //  ["9"]
```

## Properties

### dynamicSelector

> `static` **dynamicSelector**: `"CairoNonZero"`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:59](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L59)

The name this class is registered under in a strategy's `dynamicSelectors`.

#### Example

```typescript
const result = CairoNonZero.dynamicSelector;
// result = "CairoNonZero"
```

***

### dynamicSelector

> `readonly` **dynamicSelector**: `"CairoNonZero"` = `CairoNonZero.dynamicSelector`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:70](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L70)

The selector on the instance, which is how a composite holding it knows what built it.

#### Example

```typescript
const type = 'core::zeroable::NonZero::<core::integer::u8>';
const result = new CairoNonZero(2, type, cairoTypeStrategy).dynamicSelector;
// result = "CairoNonZero"
```

***

### content

> `readonly` **content**: [`CairoType`](../interfaces/CairoType.md)

Defined in: [src/utils/cairoDataTypes/nonZero.ts:81](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L81)

The value, built as the type the `NonZero` wraps.

#### Example

```typescript
const type = 'core::zeroable::NonZero::<core::integer::u8>';
const result = new CairoNonZero(2, type, cairoTypeStrategy).content.toApiRequest();
// result = ["2"]
```

***

### contentType

> `readonly` **contentType**: `string`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:92](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L92)

The abi type this value was built for, brackets included.

#### Example

```typescript
const type = 'core::zeroable::NonZero::<core::integer::u8>';
const result = new CairoNonZero(2, type, cairoTypeStrategy).contentType;
// result = "core::zeroable::NonZero::<core::integer::u8>"
```

## Methods

### getNonZeroType()

> `static` **getNonZeroType**(`type`): `string`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:183](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L183)

The type a NonZero wraps.

#### Parameters

##### type

`string`

the abi type to read

#### Returns

`string`

the type between the angle brackets

#### Example

```typescript
const result = CairoNonZero.getNonZeroType('core::zeroable::NonZero::<core::integer::u8>');
// result = "core::integer::u8"
```

***

### validate()

> `static` **validate**(`input`, `type`): `void`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:202](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L202)

Throw unless this is a NonZero of a type Cairo allows there.

The value is not read here : whether it is zero is checked once it has been built, since that
is what turns `'0x0'` and `0` into the same thing.

#### Parameters

##### input

`unknown`

the value, which this does not read

##### type

`string`

the abi type it is meant for

#### Returns

`void`

#### Throws

when the type is not a NonZero, or wraps a type Cairo does not allow

#### Example

```typescript
CairoNonZero.validate(1, 'core::zeroable::NonZero::<core::integer::u8>'); // passes
CairoNonZero.validate(1, 'core::zeroable::NonZero::<core::integer::u512>');
// throws Error("Validate: core::integer::u512 type is not authorized for NonZero type.")
```

***

### is()

> `static` **is**(`input`, `type`): `boolean`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:261](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L261)

Can this be read as a NonZero of this type?

The non-throwing form of [CairoNonZero.validate](#validate), so it says nothing about whether the
value is zero.

#### Parameters

##### input

`unknown`

the value to test

##### type

`string`

the abi type it is meant for

#### Returns

`boolean`

true when the type is a NonZero of an allowed type

#### Example

```typescript
const result = CairoNonZero.is(1, 'core::zeroable::NonZero::<core::integer::u8>');
// result = true
const result2 = CairoNonZero.is(1, 'core::integer::u8');
// result2 = false
```

***

### isAbiType()

> `static` **isAbiType**(`type`): `boolean`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:282](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L282)

Is this abi type a NonZero?

#### Parameters

##### type

`string`

the abi type to test

#### Returns

`boolean`

true for `core::zeroable::NonZero::<T>`

#### Example

```typescript
const result = CairoNonZero.isAbiType('core::zeroable::NonZero::<core::integer::u8>');
// result = true
const result2 = CairoNonZero.isAbiType('core::integer::u8');
// result2 = false
```

***

### validateValue()

> **validateValue**(`cairoInstance`): `void`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:234](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L234)

Throw unless this built value is one a NonZero may hold, and is not zero.

Only a value given raw goes through here : one already built is taken as it stands, and a
response is read as it comes.

#### Parameters

##### cairoInstance

[`CairoType`](../interfaces/CairoType.md)

the value that was just built

#### Returns

`void`

#### Throws

when the value is zero, or of a class a NonZero may not hold

#### Example

```typescript
// called from the constructor
const type = 'core::zeroable::NonZero::<core::integer::u8>';
new CairoNonZero(0, type, cairoTypeStrategy);
// throws Error("ValidateValue: value 0 is not authorized in NonZero type.")
```

***

### toApiRequest()

> **toApiRequest**(): `string`[]

Defined in: [src/utils/cairoDataTypes/nonZero.ts:299](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L299)

Serialize to the felts a contract call carries.

Exactly the felts of the wrapped value : a NonZero is a promise about a value, not a shape
around it.

#### Returns

`string`[]

the wrapped value's felts, flagged as compiled

#### Example

```typescript
const type = 'core::zeroable::NonZero::<core::integer::u8>';
const result = new CairoNonZero(2, type, cairoTypeStrategy).toApiRequest();
// result = ["2"]
```

***

### decompose()

> **decompose**(`strategyDecompose`): `any`

Defined in: [src/utils/cairoDataTypes/nonZero.ts:315](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/nonZero.ts#L315)

Read the wrapped value back as the plain value a caller reads.

#### Parameters

##### strategyDecompose

[`AllowArray`](../type-aliases/AllowArray.md)\<[`CairoTypeStrategy`](../type-aliases/CairoTypeStrategy.md)\>

how to read the value back

#### Returns

`any`

the value the NonZero wraps

#### Throws

when no strategy can read it back

#### Example

```typescript
const type = 'core::zeroable::NonZero::<core::integer::u8>';
const result = new CairoNonZero(2, type, cairoTypeStrategy).decompose(cairoTypeStrategy);
// result = 2n
```

# Class: CairoContractAddress

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L29)

A Cairo `core::starknet::contract_address::ContractAddress` : the address of a deployed contract.

On the wire it is a field element like any other, so what this class adds over
[CairoFelt252](CairoFelt252.md) is the narrower bound an address has : `ADDR_BOUND`, which is what an
address is computed modulo and what `validateAndParseAddress` already refuses to exceed. The
252 bits the RPC spec states are looser than both, and never what binds.

A number, a bigint, a decimal string and a hexadecimal string are all read as the same number.
Text is **not** an accepted input : an address spelled as words is a mistake, not a value.

## Example

```typescript
// the same address, reached three ways
new CairoContractAddress('0x1234').toBigInt(); // 4660n
new CairoContractAddress(4660).toBigInt(); //    4660n
new CairoContractAddress('4660').toBigInt(); //  4660n
```

## Constructors

### Constructor

> **new CairoContractAddress**(`data`): `CairoContractAddress`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:60](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L60)

Build from a number or a numeric string, refusing text and anything wider than 252 bits.

#### Parameters

##### data

`unknown`

the address to carry, within [0, 2^252 - 1]

#### Returns

`CairoContractAddress`

#### Throws

when the value is text, a decimal number, not a felt252 input, or out of range

#### Example

```typescript
const result = new CairoContractAddress('0x1234').toApiRequest();
// result = ["4660"]
```

## Properties

### abiSelector

> `static` **abiSelector**: `"core::starknet::contract_address::ContractAddress"` = `Literal.ContractAddress`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L48)

The abi type this class serializes.

#### Example

```typescript
const result = CairoContractAddress.abiSelector;
// result = "core::starknet::contract_address::ContractAddress"
```

***

### data

> **data**: `bigint`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:38](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L38)

The address, always as a bigint.

#### Example

```typescript
const result = new CairoContractAddress('0x1234').data;
// result = 4660n
```

## Methods

### validate()

> `static` **validate**(`data`): `void`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:129](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L129)

Throw unless the value can be carried by a ContractAddress.

Text is refused first, then a number with a decimal part. A number or a bigint is read as it
is, so that a negative one reaches the range check. Anything else is read as a felt252 — which
is what refuses a null, an object or an unsupported type. The value is finally checked against
the bound an address has, which is narrower than the field.

#### Parameters

##### data

`unknown`

the value to check

#### Returns

`void`

#### Throws

when the value is text, a decimal number, not a felt252 input, or out of range

#### Example

```typescript
CairoContractAddress.validate('0x1234'); // passes
CairoContractAddress.validate('abc');
// throws Error("Invalid input: a ContractAddress cannot be built from text")
CairoContractAddress.validate(2n ** 251n);
// throws Error("Value is out of ContractAddress range [0, 3618502788666131106986593281521497120414687020801267626233049500247285300991]")
CairoContractAddress.validate(-1);
// throws Error("Value is out of ContractAddress range [0, 3618502788666131106986593281521497120414687020801267626233049500247285300991]")
```

***

### is()

> `static` **is**(`data`): `boolean`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:161](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L161)

Can this value be carried by a ContractAddress?

The non-throwing form of [CairoContractAddress.validate](#validate), so it answers false for every
input that one refuses, whatever the reason.

#### Parameters

##### data

`unknown`

the value to test

#### Returns

`boolean`

true when the value fits in a ContractAddress

#### Example

```typescript
const result = CairoContractAddress.is('0x1234');
// result = true
const result2 = CairoContractAddress.is('abc');
// result2 = false     (text, not a number)
```

***

### isAbiType()

> `static` **isAbiType**(`abiType`): `boolean`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:184](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L184)

Is this abi type the one this class serializes?

#### Parameters

##### abiType

`string`

the abi type to test

#### Returns

`boolean`

true for `core::starknet::contract_address::ContractAddress`

#### Example

```typescript
const result = CairoContractAddress.isAbiType(
  'core::starknet::contract_address::ContractAddress'
);
// result = true
const result2 = CairoContractAddress.isAbiType('core::felt252');
// result2 = false
```

***

### factoryFromApiResponse()

> `static` **factoryFromApiResponse**(`responseIterator`): `CairoContractAddress`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:199](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L199)

Read one ContractAddress off a contract response, advancing the iterator past it.

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this address

#### Returns

`CairoContractAddress`

the address that was read

#### Example

```typescript
const response = ['0x1234'];
const result = CairoContractAddress.factoryFromApiResponse(response.values()).toBigInt();
// result = 4660n
```

***

### toApiRequest()

> **toApiRequest**(): `string`[]

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:74](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L74)

Serialize to the single felt a contract call carries.

#### Returns

`string`[]

one decimal-string felt, flagged as compiled

#### Example

```typescript
const result = new CairoContractAddress('0x1234').toApiRequest();
// result = ["4660"]
```

***

### toBigInt()

> **toBigInt**(): `bigint`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:87](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L87)

The address as a number.

#### Returns

`bigint`

the number this address holds

#### Example

```typescript
const result = new CairoContractAddress('0x1234').toBigInt();
// result = 4660n
```

***

### toHexString()

> **toHexString**(): `string`

Defined in: [src/utils/cairoDataTypes/contractAddress.ts:105](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/contractAddress.ts#L105)

The address in hexadecimal, without padding.

The 64 hex digits an address is usually written with are not restored here : leading zeros
are dropped, as they are everywhere else in the library.

#### Returns

`string`

the address as a 0x-prefixed hex string

#### Example

```typescript
const result = new CairoContractAddress(4660).toHexString();
// result = "0x1234"
const result2 = new CairoContractAddress('0x0034').toHexString();
// result2 = "0x34"     (four digits in, two out)
```

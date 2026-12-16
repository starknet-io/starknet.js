# Abstract Class: AbiParserInterface

Defined in: [src/utils/calldata/parser/interface.ts:11](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L11)

Abi parser interface

Beyond reading the abi's shape, a parser is what turns a value into felts and reads one back.
Both directions go through `parseRequestField` and `parseResponse`, so that a caller — `CallData`,
`parseEvents` — never has to know which parser it holds, nor how that one serializes.

## Constructors

### Constructor

> **new AbiParserInterface**(): `AbiParserInterface`

#### Returns

`AbiParserInterface`

## Properties

### parsingStrategies

> `abstract` **parsingStrategies**: [`CairoTypeStrategy`](../type-aliases/CairoTypeStrategy.md)[]

Defined in: [src/utils/calldata/parser/interface.ts:28](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L28)

The strategies this parser drives the Cairo type classes with, assembled from the abi.

Reachable because it is the only way to get a strategy that knows a contract's own types: the
language's types are in `cairoTypeStrategy`, but a struct or a custom enum is keyed by the
name the contract chose, and this is where those names are registered. Building a
`CairoStruct` or a `CairoArray` over one of them takes what is here:

```typescript
const strategies = myCallData.parser.parsingStrategies;
const points = new CairoArray(list, 'core::array::Array::<my::Point>', strategies);
```

Empty on a Cairo 0 parser, which serializes without those classes — never absent, so that a
caller reading it does not have to prove it exists before using it.

## Methods

### methodInputsLength()

> `abstract` **methodInputsLength**(`abiMethod`): `number`

Defined in: [src/utils/calldata/parser/interface.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L35)

Helper to calculate inputs length from abi

#### Parameters

##### abiMethod

[`FunctionAbi`](../type-aliases/FunctionAbi.md)

FunctionAbi

#### Returns

`number`

number

***

### getMethod()

> `abstract` **getMethod**(`name`): [`FunctionAbi`](../type-aliases/FunctionAbi.md) \| `undefined`

Defined in: [src/utils/calldata/parser/interface.ts:42](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L42)

get method definition from abi

#### Parameters

##### name

`string`

string

#### Returns

[`FunctionAbi`](../type-aliases/FunctionAbi.md) \| `undefined`

FunctionAbi | undefined

***

### getLegacyFormat()

> `abstract` **getLegacyFormat**(): [`Abi`](../type-aliases/Abi.md)

Defined in: [src/utils/calldata/parser/interface.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L48)

Return Abi in legacy format

#### Returns

[`Abi`](../type-aliases/Abi.md)

Abi

***

### validateRequestFields()

> `abstract` **validateRequestFields**(`abiMethod`, `args`): `void`

Defined in: [src/utils/calldata/parser/interface.ts:60](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L60)

Check the arguments of a method before any of them is serialized

Only a parser that does not build Cairo types has anything to do here: where those classes are
what serializes, they check as they build, and checking beforehand would build twice.

#### Parameters

##### abiMethod

[`FunctionAbi`](../type-aliases/FunctionAbi.md)

the method the arguments are meant for

##### args

`any`[]

the arguments, in the abi's order

#### Returns

`void`

***

### parseRequestField()

> `abstract` **parseRequestField**(`value`, `input`): `string` \| `string`[]

Defined in: [src/utils/calldata/parser/interface.ts:68](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L68)

Serialize one argument to the felts a contract call carries

#### Parameters

##### value

`unknown`

the argument to serialize

##### input

[`AbiEntry`](../type-aliases/AbiEntry.md)

the abi entry this argument stands for, whose name the errors quote

#### Returns

`string` \| `string`[]

string | string[]

***

### parseResponse()

> `abstract` **parseResponse**(`responseIterator`, `output`, `parsedResult?`): `any`

Defined in: [src/utils/calldata/parser/interface.ts:77](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/interface.ts#L77)

Read one value off a contract response, advancing the iterator past it

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this value

##### output

[`AbiEntry`](../type-aliases/AbiEntry.md) \| [`EventEntry`](../type-aliases/EventEntry.md)

the abi entry describing what to read

##### parsedResult?

[`ParsedStruct`](../type-aliases/ParsedStruct.md) \| [`Args`](../type-aliases/Args.md)

what has been read so far, where a Cairo 0 array finds its `${name}_len`

#### Returns

`any`

any

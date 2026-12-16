# Class: CallData

Defined in: [src/utils/calldata/index.ts:70](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L70)

## Constructors

### Constructor

> **new CallData**(`abi`, `parsingStrategy?`): `CallData`

Defined in: [src/utils/calldata/index.ts:79](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L79)

#### Parameters

##### abi

[`Abi`](../type-aliases/Abi.md)

##### parsingStrategy?

[`CairoTypeStrategy`](../type-aliases/CairoTypeStrategy.md) \| [`ParsingStrategy`](../type-aliases/ParsingStrategy.md)

#### Returns

`CallData`

## Properties

### abi

> **abi**: [`Abi`](../type-aliases/Abi.md)

Defined in: [src/utils/calldata/index.ts:71](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L71)

***

### parser

> **parser**: [`AbiParserInterface`](AbiParserInterface.md)

Defined in: [src/utils/calldata/index.ts:73](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L73)

## Methods

### compile()

> `static` **compile**(`rawArgs`): [`Calldata`](../type-aliases/Calldata.md)

Defined in: [src/utils/calldata/index.ts:220](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L220)

Compile contract callData without abi

An instance of a Cairo type class — `CairoByteArray`, `CairoBytes31`, `CairoUint256`, … — is
serialized by that class, so it yields the same felts here as it would through an abi. Any
other object is walked field by field, which is what makes a plain `{ low, high }` and the
object of `byteArrayFromString` work just as well.

A `string[]` value is always read as a Cairo array and gains a length in front of it, an
already compiled one included : pass the instance itself rather than its `toApiRequest()`.

#### Parameters

##### rawArgs

[`RawArgs`](../type-aliases/RawArgs.md)

RawArgs representing cairo method arguments or string array of compiled data

#### Returns

[`Calldata`](../type-aliases/Calldata.md)

Calldata

#### Example

```typescript
const result = CallData.compile({ text: CairoByteArray.fromText('12345') });
// result = ["0", "211295614005", "5"]
const result2 = CallData.compile({ text: CairoByteArray.fromText('12345').toApiRequest() });
// result2 = ["3", "0", "211295614005", "5"]   the three felts, behind an array length
```

***

### getAbiStruct()

> `static` **getAbiStruct**(`abi`): [`AbiStructs`](../type-aliases/AbiStructs.md)

Defined in: [src/utils/calldata/index.ts:363](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L363)

Helper to extract structs from abi

#### Parameters

##### abi

[`Abi`](../type-aliases/Abi.md)

Abi

#### Returns

[`AbiStructs`](../type-aliases/AbiStructs.md)

AbiStructs - structs from abi

***

### getAbiEnum()

> `static` **getAbiEnum**(`abi`): [`AbiEnums`](../type-aliases/AbiEnums.md)

Defined in: [src/utils/calldata/index.ts:372](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L372)

Helper to extract enums from abi

#### Parameters

##### abi

[`Abi`](../type-aliases/Abi.md)

Abi

#### Returns

[`AbiEnums`](../type-aliases/AbiEnums.md)

AbiEnums - enums from abi

***

### toCalldata()

> `static` **toCalldata**(`rawCalldata?`): [`Calldata`](../type-aliases/Calldata.md)

Defined in: [src/utils/calldata/index.ts:381](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L381)

Helper: Compile HexCalldata | RawCalldata | RawArgs

#### Parameters

##### rawCalldata?

[`RawArgs`](../type-aliases/RawArgs.md) = `[]`

HexCalldata | RawCalldata | RawArgs

#### Returns

[`Calldata`](../type-aliases/Calldata.md)

Calldata

***

### toHex()

> `static` **toHex**(`raw?`): [`HexCalldata`](../type-aliases/HexCalldata.md)

Defined in: [src/utils/calldata/index.ts:390](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L390)

Helper: Convert raw to HexCalldata

#### Parameters

##### raw?

[`RawArgs`](../type-aliases/RawArgs.md) = `[]`

HexCalldata | RawCalldata | RawArgs

#### Returns

[`HexCalldata`](../type-aliases/HexCalldata.md)

HexCalldata

***

### validate()

> **validate**(`type`, `method`, `args?`): `void`

Defined in: [src/utils/calldata/index.ts:92](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L92)

Validate arguments passed to the method as corresponding to the ones in the abi

#### Parameters

##### type

`"DEPLOY"` \| `"INVOKE"` \| `"CALL"`

ValidateType - type of the method

##### method

`string`

string - name of the method

##### args?

[`ArgsOrCalldata`](../type-aliases/ArgsOrCalldata.md) = `[]`

ArgsOrCalldata - arguments that are passed to the method

#### Returns

`void`

***

### compile()

> **compile**(`method`, `argsCalldata`): [`Calldata`](../type-aliases/Calldata.md)

Defined in: [src/utils/calldata/index.ts:154](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L154)

Compile contract callData with abi
Parse the calldata by using input fields from the abi for that method

#### Parameters

##### method

`string`

string - method name

##### argsCalldata

[`RawArgs`](../type-aliases/RawArgs.md)

RawArgs - arguments passed to the method. Can be an array of arguments (in the order of abi definition), or an object constructed in conformity with abi (in this case, the parameter can be in a wrong order).

#### Returns

[`Calldata`](../type-aliases/Calldata.md)

Calldata - parsed arguments in format that contract is expecting

#### Example

```typescript
const calldata = myCallData.compile("constructor", ["0x34a", [1, 3n]]);
```
```typescript
const calldata2 = myCallData.compile("constructor", {list:[1, 3n], balance:"0x34"}); // wrong order is valid
```

***

### parse()

> **parse**(`method`, `response`): [`CallResult`](../type-aliases/CallResult.md)

Defined in: [src/utils/calldata/index.ts:327](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L327)

Parse elements of the response array and structuring them into response object

#### Parameters

##### method

`string`

string - method name

##### response

`string`[]

string[] - response from the method

#### Returns

[`CallResult`](../type-aliases/CallResult.md)

Result - parsed response corresponding to the abi

***

### format()

> **format**(`method`, `response`, `format`): [`CallResult`](../type-aliases/CallResult.md)

Defined in: [src/utils/calldata/index.ts:353](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L353)

Format cairo method response data to native js values based on provided format schema

#### Parameters

##### method

`string`

string - cairo method name

##### response

`string`[]

string[] - cairo method response

##### format

`object`

object - formatter object schema

#### Returns

[`CallResult`](../type-aliases/CallResult.md)

Result - parsed and formatted response object

***

### decodeParameters()

> **decodeParameters**(`typeCairo`, `response`): [`AllowArray`](../type-aliases/AllowArray.md)\<[`CallResult`](../type-aliases/CallResult.md)\>

Defined in: [src/utils/calldata/index.ts:405](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/index.ts#L405)

Parse the elements of a contract response and structure them into one or several Result.
In Cairo 0, arrays are not supported.

#### Parameters

##### typeCairo

[`AllowArray`](../type-aliases/AllowArray.md)\<`string`\>

string or string[] - Cairo type name, ex : "hello::hello::UserData"

##### response

`string`[]

string[] - serialized data corresponding to typeCairo.

#### Returns

[`AllowArray`](../type-aliases/AllowArray.md)\<[`CallResult`](../type-aliases/CallResult.md)\>

Result or Result[] - parsed response corresponding to typeData.

#### Example

```ts
const res2=helloCallData.decodeParameters("hello::hello::UserData",["0x123456","0x1"]);
result = { address: 1193046n, is_claimed: true }
```

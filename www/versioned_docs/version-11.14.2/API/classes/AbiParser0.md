# Class: AbiParser0

Defined in: [src/utils/calldata/parser/parser-0.ts:51](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L51)

The abi parser for Cairo 0 contracts.

It is an exact twin of [AbiParser1](AbiParser1.md) at the moment it was split off, and the split is the
whole point : a Cairo 0 abi speaks of `felt` and `felt*`, types the Cairo type classes do not
register, so it stays on the parsers that predate them while Cairo 1 moves over. Everything
Cairo 0 needs then sits in one place — this class, `requestParser.ts`, `responseParser.ts` and
`validate.ts` — and the day support for it is dropped, that is what gets deleted.

A Cairo 0 abi is recognized by `getAbiVersion` returning 0, which happens when the first
function or constructor that has any input or output declares it with a type carrying no `::`.

## Example

```typescript
const abi = [
  {
    type: 'function',
    name: 'get_balance',
    inputs: [],
    outputs: [{ name: 'balance', type: 'felt' }],
    stateMutability: 'view',
  },
];
const parser = new AbiParser0(abi);
const result = parser.getLegacyFormat() === abi;
// result = true
```

## Implements

- [`AbiParserInterface`](AbiParserInterface.md)

## Constructors

### Constructor

> **new AbiParser0**(`abi`, `parsingStrategy?`): `AbiParser0`

Defined in: [src/utils/calldata/parser/parser-0.ts:110](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L110)

Build a parser for a Cairo 0 abi.

The two strategy shapes share one argument across the three parsers, so this one refuses the
other's rather than ignore it : a `CairoTypeStrategy` registers `core::` types, which a Cairo 0
abi never names, and accepting it would do nothing the caller asked for.

#### Parameters

##### abi

[`Abi`](../type-aliases/Abi.md)

the contract's abi

##### parsingStrategy?

[`CairoTypeStrategy`](../type-aliases/CairoTypeStrategy.md) \| [`ParsingStrategy`](../type-aliases/ParsingStrategy.md)

how to serialize each type, `hdParsingStrategy`
when not given

#### Returns

`AbiParser0`

#### Throws

when handed a strategy of Cairo type classes

#### Example

```typescript
const parser = new AbiParser0(abi);
const result = parser.getMethod('get_balance')?.name;
// result = "get_balance"
```

## Properties

### abi

> **abi**: [`Abi`](../type-aliases/Abi.md)

Defined in: [src/utils/calldata/parser/parser-0.ts:60](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L60)

The abi this parser was built from, untouched.

#### Example

```typescript
const result = new AbiParser0(abi).abi.length;
// result = 1
```

***

### parsingStrategy

> **parsingStrategy**: [`ParsingStrategy`](../type-aliases/ParsingStrategy.md)

Defined in: [src/utils/calldata/parser/parser-0.ts:70](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L70)

How each abi type is turned into felts and read back.

#### Example

```typescript
const result = new AbiParser0(abi).parsingStrategy === hdParsingStrategy;
// result = true     (the default, when none is given)
```

***

### parsingStrategies

> **parsingStrategies**: [`CairoTypeStrategy`](../type-aliases/CairoTypeStrategy.md)[] = `[]`

Defined in: [src/utils/calldata/parser/parser-0.ts:85](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L85)

The strategies driving the Cairo type classes — none, here.

This parser serializes through `requestParser` and `responseParser`, which predate those
classes, so there is nothing to carry. Empty rather than absent: the field is on the interface
so that reading `myCallData.parser.parsingStrategies` never has to be guarded, and a Cairo 0
abi has no `core::` type a strategy could hold anyway.

#### Example

```typescript
const result = new AbiParser0(abi).parsingStrategies;
// result = []
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`parsingStrategies`](AbiParserInterface.md#parsingstrategies)

## Methods

### validateRequestFields()

> **validateRequestFields**(`abiMethod`, `args`): `void`

Defined in: [src/utils/calldata/parser/parser-0.ts:142](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L142)

Check the arguments of a method before any of them is serialized.

This parser does the checking and the serializing in two separate passes, which is why it has
something to do here where [AbiParser1](AbiParser1.md) has not : its Cairo type classes check as they
build, so a pass beforehand would build everything twice.

#### Parameters

##### abiMethod

[`FunctionAbi`](../type-aliases/FunctionAbi.md)

the method the arguments are meant for

##### args

`any`[]

the arguments, in the abi's order

#### Returns

`void`

#### Throws

when an argument does not fit the type its input declares

#### Example

```typescript
const method = {
  type: 'function',
  name: 'f',
  inputs: [{ name: 'x', type: 'felt' }],
  outputs: [],
  stateMutability: 'view',
};
new AbiParser0(abi).validateRequestFields(method, [1000]); // passes
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`validateRequestFields`](AbiParserInterface.md#validaterequestfields)

***

### parseRequestField()

> **parseRequestField**(`value`, `input`): `string` \| `string`[]

Defined in: [src/utils/calldata/parser/parser-0.ts:162](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L162)

Serialize one argument to the felts a contract call carries.

The abi entry is passed whole rather than just its type, because the error messages name the
field : `ABI expected parameter tokens to be array, got abc`.

#### Parameters

##### value

`unknown`

the argument to serialize

##### input

[`AbiEntry`](../type-aliases/AbiEntry.md)

the abi entry this argument stands for

#### Returns

`string` \| `string`[]

the felts, one string for a single-felt type

#### Throws

when the value does not fit the declared type

#### Example

```typescript
const parser = new AbiParser0(abi);
const result = parser.parseRequestField(1000, { name: 'x', type: 'felt' });
// result = ["1000"]
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`parseRequestField`](AbiParserInterface.md#parserequestfield)

***

### parseResponse()

> **parseResponse**(`responseIterator`, `output`, `parsedResult?`): `any`

Defined in: [src/utils/calldata/parser/parser-0.ts:193](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L193)

Read one value off a contract response, advancing the iterator past it.

`parsedResult` is what makes a Cairo 0 array readable : its length is a separate output,
`${name}_len`, read just before it, and there is nothing in the felts themselves to say where
the array stops.

#### Parameters

##### responseIterator

`Iterator`\<`string`\>

the response felts, positioned on this value

##### output

[`AbiEntry`](../type-aliases/AbiEntry.md) \| [`EventEntry`](../type-aliases/EventEntry.md)

the abi entry describing what to read

##### parsedResult?

[`ParsedStruct`](../type-aliases/ParsedStruct.md) \| [`Args`](../type-aliases/Args.md)

what has been read so far, which is where an
array finds its `${name}_len`

#### Returns

`any`

the value, as the plain JS type the caller reads

#### Example

```typescript
const parser = new AbiParser0(abi);
const result = parser.parseResponse(['0x3e8'].values(), { name: 'x', type: 'felt' });
// result = 1000n
const response = ['0x1', '0x2', '0x3'].values();
const result2 = parser.parseResponse(response, { name: 'r', type: 'felt*' }, { r_len: 3n });
// result2 = [1n, 2n, 3n]
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`parseResponse`](AbiParserInterface.md#parseresponse)

***

### getRequestParser()

> **getRequestParser**(`abiType`): (`val`) => `any`

Defined in: [src/utils/calldata/parser/parser-0.ts:222](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L222)

How to serialize a value of this abi type.

Cairo 0's own type names never reach here : `parseBaseTypes` asks for `core::felt252` for
everything it does not recognize, which is what a `felt` ends up being.

#### Parameters

##### abiType

`string`

the abi type to serialize

#### Returns

the function turning a value into its felts

(`val`) => `any`

#### Throws

when the strategy has no entry for this type

#### Example

```typescript
const result = new AbiParser0(abi).getRequestParser('core::felt252')(1000);
// result = ["1000"]
```

***

### getResponseParser()

> **getResponseParser**(`abiType`): (`responseIterator`) => `any`

Defined in: [src/utils/calldata/parser/parser-0.ts:241](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L241)

How to read a value of this abi type off a response.

#### Parameters

##### abiType

`string`

the abi type to read

#### Returns

the function reading the value from the response felts

(`responseIterator`) => `any`

#### Throws

when the strategy has no entry for this type

#### Example

```typescript
const response = ['0x3e8'].values();
const result = new AbiParser0(abi).getResponseParser('core::felt252')(response);
// result = 1000n
```

***

### methodInputsLength()

> **methodInputsLength**(`abiMethod`): `number`

Defined in: [src/utils/calldata/parser/parser-0.ts:271](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L271)

How many arguments a caller has to provide for this method.

A Cairo 0 array is declared as two inputs, `a_len` and `a`, but a caller passes one value :
the length is derived from it. So the `_len` inputs are not counted.

#### Parameters

##### abiMethod

[`FunctionAbi`](../type-aliases/FunctionAbi.md)

the method to measure

#### Returns

`number`

the number of arguments expected

#### Example

```typescript
const method = {
  type: 'function',
  name: 'sum',
  inputs: [
    { name: 'a_len', type: 'felt' },
    { name: 'a', type: 'felt*' },
  ],
  outputs: [],
  stateMutability: 'view',
};
const result = new AbiParser0(abi).methodInputsLength(method);
// result = 1     (two inputs declared, one value to pass)
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`methodInputsLength`](AbiParserInterface.md#methodinputslength)

***

### getMethod()

> **getMethod**(`name`): [`FunctionAbi`](../type-aliases/FunctionAbi.md) \| `undefined`

Defined in: [src/utils/calldata/parser/parser-0.ts:285](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L285)

Find a method by name in the abi.

#### Parameters

##### name

`string`

the method to look for

#### Returns

[`FunctionAbi`](../type-aliases/FunctionAbi.md) \| `undefined`

the method, or nothing when the abi has no such name

#### Example

```typescript
const result = new AbiParser0(abi).getMethod('get_balance')?.outputs[0].type;
// result = "felt"
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`getMethod`](AbiParserInterface.md#getmethod)

***

### getLegacyFormat()

> **getLegacyFormat**(): [`Abi`](../type-aliases/Abi.md)

Defined in: [src/utils/calldata/parser/parser-0.ts:301](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parser-0.ts#L301)

The abi as a flat list of entries.

A Cairo 0 abi is already flat — there is no `interface` entry to unwrap, as there is from
Cairo 2 on — so this hands back what it was given.

#### Returns

[`Abi`](../type-aliases/Abi.md)

the abi, unchanged

#### Example

```typescript
const result = new AbiParser0(abi).getLegacyFormat().length;
// result = 1
```

#### Implementation of

[`AbiParserInterface`](AbiParserInterface.md).[`getLegacyFormat`](AbiParserInterface.md#getlegacyformat)

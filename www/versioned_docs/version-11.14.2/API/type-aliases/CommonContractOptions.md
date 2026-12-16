# Type Alias: CommonContractOptions

> **CommonContractOptions** = `object`

Defined in: [src/contract/types/index.type.ts:44](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/contract/types/index.type.ts#L44)

## Properties

### parseRequest?

> `optional` **parseRequest?**: `boolean`

Defined in: [src/contract/types/index.type.ts:49](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/contract/types/index.type.ts#L49)

compile and validate arguments

#### Default

```ts
true
```

***

### parseResponse?

> `optional` **parseResponse?**: `boolean`

Defined in: [src/contract/types/index.type.ts:55](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/contract/types/index.type.ts#L55)

Parse elements of the response array and structuring them into response object

#### Default

```ts
true
```

***

### parsingStrategy?

> `optional` **parsingStrategy?**: [`ParsingStrategy`](ParsingStrategy.md) \| [`CairoTypeStrategy`](CairoTypeStrategy.md)

Defined in: [src/contract/types/index.type.ts:65](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/contract/types/index.type.ts#L65)

Custom parsing strategy for request/response processing

Which of the two shapes applies follows from the abi: a Cairo 1 or Cairo 2 contract is served
by the Cairo type classes and takes a `CairoTypeStrategy` — `cairoTypeStrategy`,
`fastCairoTypeStrategy`, or one of your own built from either. A Cairo 0 contract takes the
older `ParsingStrategy`. Handing over the wrong one raises, rather than being ignored.

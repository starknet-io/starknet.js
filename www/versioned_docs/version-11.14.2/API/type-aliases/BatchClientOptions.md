# Type Alias: BatchClientOptions\<T\>

> **BatchClientOptions**\<`T`\> = `object`

Defined in: [src/utils/batch/index.ts:5](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L5)

## Type Parameters

### T

`T` *extends* `object`

## Properties

### nodeUrl

> **nodeUrl**: `string`

Defined in: [src/utils/batch/index.ts:6](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L6)

***

### headers

> **headers**: `object`

Defined in: [src/utils/batch/index.ts:7](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L7)

***

### interval

> **interval**: `number`

Defined in: [src/utils/batch/index.ts:8](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L8)

***

### baseFetch

> **baseFetch**: `NonNullable`\<[`RpcProviderOptions`](RpcProviderOptions.md)\[`"baseFetch"`\]\>

Defined in: [src/utils/batch/index.ts:9](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L9)

***

### rpcMethods

> **rpcMethods**: `T`

Defined in: [src/utils/batch/index.ts:10](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L10)

***

### transport?

> `optional` **transport?**: [`RpcTransport`](../interfaces/RpcTransport.md)

Defined in: [src/utils/batch/index.ts:16](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L16)

Carries the batch to the node. Defaults to an `HttpTransport` built from `nodeUrl`,
`headers` and `baseFetch`, which is what this client did on its own before the option
existed.

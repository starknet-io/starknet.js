# Class: BatchClient\<T\>

Defined in: [src/utils/batch/index.ts:19](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L19)

## Type Parameters

### T

`T` *extends* `object`

## Constructors

### Constructor

> **new BatchClient**\<`T`\>(`options`): `BatchClient`\<`T`\>

Defined in: [src/utils/batch/index.ts:42](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L42)

#### Parameters

##### options

[`BatchClientOptions`](../type-aliases/BatchClientOptions.md)\<`T`\>

#### Returns

`BatchClient`\<`T`\>

## Properties

### nodeUrl

> **nodeUrl**: `string`

Defined in: [src/utils/batch/index.ts:20](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L20)

***

### headers

> **headers**: `object`

Defined in: [src/utils/batch/index.ts:22](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L22)

***

### interval

> **interval**: `number`

Defined in: [src/utils/batch/index.ts:24](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L24)

***

### requestId

> **requestId**: `number` = `0`

Defined in: [src/utils/batch/index.ts:26](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L26)

## Methods

### fetch()

> **fetch**\<`M`, `TResponse`\>(`method`, `params?`, `id?`): `Promise`\<`TResponse`\>

Defined in: [src/utils/batch/index.ts:110](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/batch/index.ts#L110)

Automatically batches and fetches JSON-RPC calls in a single request.

#### Type Parameters

##### M

`M` *extends* `string` \| `number` \| `symbol`

##### TResponse

`TResponse` *extends* [`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md) & `object`

#### Parameters

##### method

`M`

Method to call

##### params?

`T`\[`M`\]\[`"params"`\]

Method parameters

##### id?

`string` \| `number`

JSON-RPC Request ID

#### Returns

`Promise`\<`TResponse`\>

JSON-RPC Response

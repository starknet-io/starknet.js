# Type Alias: RequestFn

> **RequestFn** = \<`T`\>(`call`) => `Promise`\<[`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\[`T`\]\[`"result"`\]\>

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/wallet-api/methods.d.ts:138

## Type Parameters

### T

`T` *extends* [`RpcMessage`](RpcMessage.md)\[`"type"`\]

## Parameters

### call

[`RequestFnCall`](RequestFnCall.md)\<`T`\>

## Returns

`Promise`\<[`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\[`T`\]\[`"result"`\]\>

# Type Alias: RequestFn

> **RequestFn** = \<`T`\>(`call`) => `Promise`\<[`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\[`T`\]\[`"result"`\]\>

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:236

## Type Parameters

### T

`T` *extends* [`RpcMessage`](RpcMessage.md)\[`"type"`\]

## Parameters

### call

[`RequestFnCall`](RequestFnCall.md)\<`T`\>

## Returns

`Promise`\<[`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\[`T`\]\[`"result"`\]\>

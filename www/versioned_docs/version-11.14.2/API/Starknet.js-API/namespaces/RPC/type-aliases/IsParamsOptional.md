# Type Alias: IsParamsOptional\<T\>

> **IsParamsOptional**\<`T`\> = `undefined` *extends* [`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\[`T`\]\[`"params"`\] ? `true` : `false`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:228

## Type Parameters

### T

`T` *extends* keyof [`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)

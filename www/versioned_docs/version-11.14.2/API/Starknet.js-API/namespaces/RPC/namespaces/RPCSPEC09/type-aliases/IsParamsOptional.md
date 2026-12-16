# Type Alias: IsParamsOptional\<T\>

> **IsParamsOptional**\<`T`\> = `undefined` *extends* [`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\[`T`\]\[`"params"`\] ? `true` : `false`

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/wallet-api/methods.d.ts:130

## Type Parameters

### T

`T` *extends* keyof [`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)

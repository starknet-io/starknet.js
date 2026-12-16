# Type Alias: RpcMessage

> **RpcMessage** = `{ [K in keyof RpcTypeToMessageMap]: { type: K } & RpcTypeToMessageMap[K] }`\[keyof [`RpcTypeToMessageMap`](../interfaces/RpcTypeToMessageMap.md)\]

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/wallet-api/methods.d.ts:125

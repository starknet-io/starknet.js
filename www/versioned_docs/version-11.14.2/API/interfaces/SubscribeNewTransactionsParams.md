# Interface: SubscribeNewTransactionsParams

Defined in: [src/channel/ws/ws\_0\_10.ts:51](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L51)

## Properties

### finalityStatus?

> `optional` **finalityStatus?**: [`TXN_STATUS_WITHOUT_L1`](../Starknet.js-API/namespaces/RPC/type-aliases/TXN_STATUS_WITHOUT_L1.md)[]

Defined in: [src/channel/ws/ws\_0\_10.ts:53](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L53)

Finality status filter

***

### senderAddress?

> `optional` **senderAddress?**: [`BigNumberish`](../type-aliases/BigNumberish.md)[]

Defined in: [src/channel/ws/ws\_0\_10.ts:55](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L55)

Filter by sender addresses

***

### tags?

> `optional` **tags?**: `"INCLUDE_PROOF_FACTS"`[]

Defined in: [src/channel/ws/ws\_0\_10.ts:57](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L57)

Subscription tags for additional data (RPC 0.10.1+)

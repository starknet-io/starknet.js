# Type Alias: L1L2MessageStatus

> **L1L2MessageStatus** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:180

Ethereum l1_handler tx hash and status for L1 -> L2 messages sent by the l1 transaction

## Properties

### transaction\_hash

> **transaction\_hash**: [`TXN_HASH`](TXN_HASH.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:184

l1_handler tx hash

***

### finality\_status

> **finality\_status**: [`TXN_FINALITY_STATUS`](TXN_FINALITY_STATUS.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:188

finality status of the L1 -> L2 messages sent by the l1 transaction

***

### execution\_status

> **execution\_status**: [`TXN_EXECUTION_STATUS`](TXN_EXECUTION_STATUS.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:192

the failure reason, only appears if finality_status is REJECTED

***

### failure\_reason?

> `optional` **failure\_reason?**: `string`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:196

The failure reason. Only appears if `execution_status` is REVERTED

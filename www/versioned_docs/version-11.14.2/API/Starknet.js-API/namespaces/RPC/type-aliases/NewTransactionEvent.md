# Type Alias: NewTransactionEvent

> **NewTransactionEvent** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:224

Notification to the client of a new transaction, with its current finality status

## Properties

### subscription\_id

> **subscription\_id**: [`SUBSCRIPTION_ID`](SUBSCRIPTION_ID.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:225

***

### result

> **result**: [`TXN_WITH_HASH`](TXN_WITH_HASH.md) & `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:229

A transaction and its current finality status

#### Type Declaration

##### finality\_status

> **finality\_status**: [`TXN_STATUS_WITHOUT_L1`](TXN_STATUS_WITHOUT_L1.md)

# Type Alias: StarknetEventsEvent

> **StarknetEventsEvent** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:198

Notification to the client of a new event. The event also includes the finality status of the transaction emitting the event

## Properties

### subscription\_id

> **subscription\_id**: [`SUBSCRIPTION_ID`](SUBSCRIPTION_ID.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:199

***

### result

> **result**: [`EMITTED_EVENT`](EMITTED_EVENT.md) & `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:200

#### Type Declaration

##### finality\_status

> **finality\_status**: [`TXN_FINALITY_STATUS`](TXN_FINALITY_STATUS.md)

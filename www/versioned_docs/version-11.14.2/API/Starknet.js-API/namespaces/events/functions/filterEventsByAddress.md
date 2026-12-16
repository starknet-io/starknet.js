# Function: filterEventsByAddress()

> **filterEventsByAddress**\<`T`\>(`events`, `contractAddress`): `T`[]

Defined in: [src/utils/events/index.ts:334](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/events/index.ts#L334)

Filter events by contract address

## Type Parameters

### T

`T` *extends* `object`

## Parameters

### events

`T`[] \| `undefined`

Array of events to filter (defaults to empty array if undefined)

### contractAddress

`string`

Address to filter by

## Returns

`T`[]

Filtered events matching the contract address

## Example

```typescript
const myEvents = filterEventsByAddress(allEvents, '0x123...');
```

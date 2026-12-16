# Type Alias: SubscriptionOptions

> **SubscriptionOptions** = `object`

Defined in: [src/channel/ws/subscription.ts:27](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscription.ts#L27)

Options for creating a new Subscription instance

## Properties

### channel

> **channel**: [`SubscriptionOwner`](SubscriptionOwner.md)

Defined in: [src/channel/ws/subscription.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscription.ts#L29)

The channel that created this subscription and can end it

***

### method

> **method**: `string`

Defined in: [src/channel/ws/subscription.ts:31](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscription.ts#L31)

The JSON-RPC method used to create this subscription

***

### params?

> `optional` **params?**: `object`

Defined in: [src/channel/ws/subscription.ts:33](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscription.ts#L33)

The parameters used to create this subscription (optional, defaults to empty object)

***

### id

> **id**: [`SUBSCRIPTION_ID`](../Starknet.js-API/namespaces/RPC/type-aliases/SUBSCRIPTION_ID.md)

Defined in: [src/channel/ws/subscription.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscription.ts#L35)

The unique identifier for this subscription

***

### maxBufferSize

> **maxBufferSize**: `number`

Defined in: [src/channel/ws/subscription.ts:37](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscription.ts#L37)

The maximum number of events to buffer

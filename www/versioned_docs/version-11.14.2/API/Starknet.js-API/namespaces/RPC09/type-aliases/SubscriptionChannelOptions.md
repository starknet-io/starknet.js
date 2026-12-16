# Type Alias: SubscriptionChannelOptions

> **SubscriptionChannelOptions** = `object`

Defined in: [src/channel/ws/subscriptionChannel.ts:33](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L33)

What a [SubscriptionChannel](../../RPC0102/classes/SubscriptionChannel.md) needs: a socket to borrow, and how much to buffer.

## Properties

### transport

> **transport**: [`WsTransport`](../../../../classes/WsTransport.md)

Defined in: [src/channel/ws/subscriptionChannel.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L35)

The transport to send on and listen to. Borrowed, never closed by this channel.

***

### maxBufferSize?

> `optional` **maxBufferSize?**: `number`

Defined in: [src/channel/ws/subscriptionChannel.ts:37](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L37)

Events held per subscription while no handler is attached. Defaults to 1000.

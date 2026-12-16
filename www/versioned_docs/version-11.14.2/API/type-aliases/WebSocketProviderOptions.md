# Type Alias: WebSocketProviderOptions

> **WebSocketProviderOptions** = [`RpcProviderOptions`](RpcProviderOptions.md) & `Omit`\<`Partial`\<[`ReconnectingWsTransportOptions`](ReconnectingWsTransportOptions.md)\>, `"nodeUrl"`\> & `Omit`\<[`SubscriptionChannelOptions`](../Starknet.js-API/namespaces/RPC09/type-aliases/SubscriptionChannelOptions.md), `"transport"`\> & `object`

Defined in: [src/provider/ws.ts:19](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L19)

Everything [WebSocketProvider](../classes/WebSocketProvider.md) accepts: the provider options, the socket options of
[ReconnectingWsTransport](../classes/ReconnectingWsTransport.md), and the subscription-channel options.

## Type Declaration

### transport?

> `optional` **transport?**: [`WsTransport`](../classes/WsTransport.md)

An already-built transport to borrow. Mutually exclusive with `nodeUrl`, and the form to
use in React: the socket lives at module scope while components own only subscriptions.

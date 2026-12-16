# Type Alias: ReconnectingWsTransportOptions

> **ReconnectingWsTransportOptions** = [`WsTransportOptions`](WsTransportOptions.md) & `object`

Defined in: [src/channel/transport/reconnectingWs.ts:8](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/reconnectingWs.ts#L8)

What [ReconnectingWsTransport](../classes/ReconnectingWsTransport.md) needs, on top of the socket options it inherits.

## Type Declaration

### autoReconnect?

> `optional` **autoReconnect?**: `boolean`

Reconnect automatically when the connection drops. Defaults to `true`.

### reconnectOptions?

> `optional` **reconnectOptions?**: [`ReconnectOptions`](ReconnectOptions.md)

How many times to retry, how long to wait, and when a connection counts as stable.

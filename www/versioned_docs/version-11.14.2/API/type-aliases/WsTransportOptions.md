# Type Alias: WsTransportOptions

> **WsTransportOptions** = `object`

Defined in: [src/channel/transport/ws.ts:50](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L50)

What [WsTransport](../classes/WsTransport.md) needs to open its socket.

## Properties

### nodeUrl

> **nodeUrl**: `string`

Defined in: [src/channel/transport/ws.ts:52](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L52)

#### Example

```ts
'wss://your-starknet-node/rpc/v0_10'
```

***

### websocket?

> `optional` **websocket?**: [`WebSocketModule`](WebSocketModule.md)

Defined in: [src/channel/transport/ws.ts:54](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L54)

Custom WebSocket implementation. Falls back to `config.get('websocket')`, then the global.

***

### requestTimeout?

> `optional` **requestTimeout?**: `number`

Defined in: [src/channel/transport/ws.ts:56](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L56)

Milliseconds before an unanswered request rejects. Defaults to 60000.

# Type Alias: WebSocketOptions

> **WebSocketOptions** = `object`

Defined in: [src/channel/ws/ws\_0\_10.ts:106](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L106)

Options for configuring the WebSocketChannel.

## Properties

### nodeUrl

> **nodeUrl**: `string`

Defined in: [src/channel/ws/ws\_0\_10.ts:111](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L111)

The URL of the WebSocket endpoint of the Starknet node.

#### Example

```ts
'ws://localhost:9545'
```

***

### websocket?

> `optional` **websocket?**: [`WebSocketModule`](WebSocketModule.md)

Defined in: [src/channel/ws/ws\_0\_10.ts:121](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L121)

This parameter can be used to provide a custom WebSocket implementation.
This is useful in environments where the global WebSocket object is not available (e.g., Node.js).

#### Example

```typescript
import WebSocket from 'ws';
const channel = new WebSocketChannel({ nodeUrl: '...', websocket: WebSocket });
```

***

### maxBufferSize?

> `optional` **maxBufferSize?**: `number`

Defined in: [src/channel/ws/ws\_0\_10.ts:126](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L126)

The maximum number of events to buffer per subscription when no handler is attached.

#### Default

```ts
1000
```

***

### autoReconnect?

> `optional` **autoReconnect?**: `boolean`

Defined in: [src/channel/ws/ws\_0\_10.ts:131](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L131)

Whether to automatically reconnect when the connection is lost.

#### Default

```ts
true
```

***

### reconnectOptions?

> `optional` **reconnectOptions?**: [`ReconnectOptions`](ReconnectOptions.md)

Defined in: [src/channel/ws/ws\_0\_10.ts:135](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L135)

Options for the automatic reconnection behavior.

***

### requestTimeout?

> `optional` **requestTimeout?**: `number`

Defined in: [src/channel/ws/ws\_0\_10.ts:140](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L140)

The timeout in milliseconds for a `sendReceive` call.

#### Default

```ts
60000
```

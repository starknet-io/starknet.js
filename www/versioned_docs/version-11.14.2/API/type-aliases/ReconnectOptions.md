# Type Alias: ReconnectOptions

> **ReconnectOptions** = `object`

Defined in: [src/channel/ws/ws\_0\_10.ts:72](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L72)

Options for configuring the automatic reconnection behavior of the WebSocketChannel.

## Properties

### retries?

> `optional` **retries?**: `number`

Defined in: [src/channel/ws/ws\_0\_10.ts:77](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L77)

The number of retries to attempt before giving up.

#### Default

```ts
5
```

***

### delay?

> `optional` **delay?**: `number`

Defined in: [src/channel/ws/ws\_0\_10.ts:82](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L82)

The initial delay in milliseconds before the first retry.

#### Default

```ts
2000
```

***

### exponential?

> `optional` **exponential?**: `number` \| `boolean`

Defined in: [src/channel/ws/ws\_0\_10.ts:87](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L87)

Whether to use the exponential backoff (delay being doubled for each subsequent retry).

#### Default

```ts
true
```

***

### stableConnectionThreshold?

> `optional` **stableConnectionThreshold?**: `number`

Defined in: [src/channel/ws/ws\_0\_10.ts:95](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/ws_0_10.ts#L95)

The minimum time in milliseconds a reconnected connection must stay open before
it is considered stable and the retry counter is reset. This prevents a gateway
that accepts the connection then immediately drops it (a "flapping" connection)
from resetting the counter on every cycle and reconnecting forever.

#### Default

```ts
5000
```

# Class: WsTransport

Defined in: [src/channel/transport/ws.ts:88](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L88)

Carries JSON-RPC envelopes over a single WebSocket.

It owns the socket and nothing else: it does not know what `starknet_getBlockWithTxs` means,
and it does not know that subscriptions exist. That is what lets one socket serve several
versioned channels at once, and lets it survive the probe channel that `RpcProvider.create()`
builds and throws away.

This transport connects once. When the connection goes away it settles everything waiting on
it and reports `'closed'`; it does not reconnect.

**Batches depend on the node.** Pathfinder accepts an array and answers with a single array
frame (measured 2026-08-10 with a raw socket), and so does starknet-devnet from 0.9.2 —
`wsTransport.ws.test.ts` exercises it against a real node. Devnet before 0.9.2 refuses it on
its `/ws` endpoint with `-32700 Parse error`.

A refusal is answered with `id: null`, which belongs to no request, so every call in the batch
runs out its `requestTimeout` instead of failing fast — worth checking on an unfamiliar node.

Prefer [ReconnectingWsTransport](ReconnectingWsTransport.md) for anything long-lived: a shared gateway drops idle
connections, and this one does not come back.

## Example

```typescript
const transport = new WsTransport({ nodeUrl: 'wss://your-starknet-node/rpc/v0_10' });
const myProvider = new WebSocketProvider({ transport });
// ... later
transport.close();
```

## Extended by

- [`ReconnectingWsTransport`](ReconnectingWsTransport.md)

## Implements

- [`RpcTransport`](../interfaces/RpcTransport.md)

## Constructors

### Constructor

> **new WsTransport**(`options`): `WsTransport`

Defined in: [src/channel/transport/ws.ts:146](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L146)

#### Parameters

##### options

[`WsTransportOptions`](../type-aliases/WsTransportOptions.md)

#### Returns

`WsTransport`

## Properties

### nodeUrl

> `readonly` **nodeUrl**: `string`

Defined in: [src/channel/transport/ws.ts:90](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L90)

The URL of the WebSocket RPC node.

***

### socket

> **socket**: `WebSocket`

Defined in: [src/channel/transport/ws.ts:98](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L98)

The underlying socket. Owned by this transport — close it through `close()`.

Not `readonly` because a subclass may replace it on a reconnection. This class never does:
one `WsTransport` is one socket, which is what its own tests rely on.

## Methods

### getState()

> **getState**(): [`WsTransportState`](../type-aliases/WsTransportState.md)

Defined in: [src/channel/transport/ws.ts:295](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L295)

The current connection state. The `getSnapshot` half of the `useSyncExternalStore` pair.

#### Returns

[`WsTransportState`](../type-aliases/WsTransportState.md)

***

### isConnected()

> **isConnected**(): `boolean`

Defined in: [src/channel/transport/ws.ts:300](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L300)

Whether the socket is open right now.

#### Returns

`boolean`

***

### allocateRequestId()

> **allocateRequestId**(): `number`

Defined in: [src/channel/transport/ws.ts:312](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L312)

Allocates the next wire id, starting at 0.

Exposed because a caller may write to the socket itself rather than through `request` —
`WebSocketChannel.send()` is fire-and-forget and correlates nothing. Drawing from this same
sequence is what stops such a write from colliding with a request this transport is
tracking, which would hand one caller the other's reply.

#### Returns

`number`

***

### on()

> **on**\<`K`\>(`event`, `listener`): () => `void`

Defined in: [src/channel/transport/ws.ts:327](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L327)

Subscribes to one of the transport's two streams.

`'statechange'` fires on every connection state transition; `'notification'` fires for
every frame the node pushes on its own.

#### Type Parameters

##### K

`K` *extends* keyof `WsTransportEvents`

#### Parameters

##### event

`K`

##### listener

(`payload`) => `void`

#### Returns

the unsubscribe function, which is what `useSyncExternalStore` requires of its
`subscribe` argument.

() => `void`

***

### request()

#### Call Signature

> **request**(`body`): `Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)\>

Defined in: [src/channel/transport/ws.ts:405](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L405)

Sends the envelope over the socket and resolves with the node's answer. See
[RpcTransport.request](../interfaces/RpcTransport.md#request) for the contract every transport honours.

Waits for the socket to be usable when it is not yet, and rejects with a `TimeoutError` after
`requestTimeout`, or with a `WebSocketNotConnectedError` if the connection is lost meanwhile.

##### Parameters

###### body

[`RequestBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/RequestBody.md)

A request envelope, or an array of them for a batch — read the note on batch
portability in the class description first.

##### Returns

`Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)\>

The response envelope, or an array of them.

##### Implementation of

[`RpcTransport`](../interfaces/RpcTransport.md).[`request`](../interfaces/RpcTransport.md#request)

#### Call Signature

> **request**(`body`): `Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)[]\>

Defined in: [src/channel/transport/ws.ts:406](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L406)

Sends the envelope over the socket and resolves with the node's answer. See
[RpcTransport.request](../interfaces/RpcTransport.md#request) for the contract every transport honours.

Waits for the socket to be usable when it is not yet, and rejects with a `TimeoutError` after
`requestTimeout`, or with a `WebSocketNotConnectedError` if the connection is lost meanwhile.

##### Parameters

###### body

[`RequestBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/RequestBody.md)[]

A request envelope, or an array of them for a batch — read the note on batch
portability in the class description first.

##### Returns

`Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)[]\>

The response envelope, or an array of them.

##### Implementation of

[`RpcTransport`](../interfaces/RpcTransport.md).[`request`](../interfaces/RpcTransport.md#request)

***

### close()

> **close**(`code?`, `reason?`): `void`

Defined in: [src/channel/transport/ws.ts:504](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/ws.ts#L504)

Closes the socket.

One object owns the socket and one object closes it. Dropping every reference to this
transport does not close anything: an open socket is a libuv handle the Node event loop
holds onto, so it must be closed explicitly.

#### Parameters

##### code?

`number`

##### reason?

`string`

#### Returns

`void`

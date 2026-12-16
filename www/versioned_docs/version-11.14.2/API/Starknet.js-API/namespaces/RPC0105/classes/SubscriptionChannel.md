# Class: SubscriptionChannel

Defined in: [src/channel/v0\_10\_5/index.ts:12](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/v0_10_5/index.ts#L12)

Verified against the installed type packages: `starknet-types-0104` and `starknet-types-0105`
declare the same five subscription method names. So this exists for the version axis rather
than for behaviour — the same reason `rpc_0_10_5.ts` is an eight-line `extends`.

## Extends

- [`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md)

## Constructors

### Constructor

> **new SubscriptionChannel**(`options`): `SubscriptionChannel`

Defined in: [src/channel/ws/subscriptionChannel.ts:115](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L115)

#### Parameters

##### options

[`SubscriptionChannelOptions`](../../RPC09/type-aliases/SubscriptionChannelOptions.md)

#### Returns

`SubscriptionChannel`

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`constructor`](../../RPC0102/classes/SubscriptionChannel.md#constructor)

## Properties

### id

> `readonly` **id**: `"RPC0.10.5-subscriptions"` = `'RPC0.10.5-subscriptions'`

Defined in: [src/channel/v0\_10\_5/index.ts:13](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/v0_10_5/index.ts#L13)

#### Overrides

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`id`](../../RPC0102/classes/SubscriptionChannel.md#id)

***

### channelSpecVersion

> `readonly` **channelSpecVersion**: `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` = `SupportedRpcVersion.v0_10_5`

Defined in: [src/channel/v0\_10\_5/index.ts:15](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/v0_10_5/index.ts#L15)

#### Overrides

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`channelSpecVersion`](../../RPC0102/classes/SubscriptionChannel.md#channelspecversion)

## Accessors

### subscriptions

#### Get Signature

> **get** **subscriptions**(): `ReadonlyMap`\<`string`, [`Subscription`](../../../../classes/Subscription.md)\<`any`\>\>

Defined in: [src/channel/ws/subscriptionChannel.ts:413](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L413)

**`Internal`**

The live subscriptions, keyed by the id the node issued.
 Exposed for the `WebSocketChannel` compatibility façade.

##### Returns

`ReadonlyMap`\<`string`, [`Subscription`](../../../../classes/Subscription.md)\<`any`\>\>

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`subscriptions`](../../RPC0102/classes/SubscriptionChannel.md#subscriptions)

## Methods

### subscribeNewHeads()

> **subscribeNewHeads**(`params?`): `Promise`\<[`SubscriptionNewHeadsEvent`](../../../../type-aliases/SubscriptionNewHeadsEvent.md)\>

Defined in: [src/channel/ws/subscriptionChannel.ts:191](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L191)

Subscribes to new block headers.

#### Parameters

##### params?

[`SubscribeNewHeadsParams`](../../../../interfaces/SubscribeNewHeadsParams.md) = `{}`

Where to start from. Defaults to the latest block; a block number or hash
replays from there, up to 1024 blocks back.

#### Returns

`Promise`\<[`SubscriptionNewHeadsEvent`](../../../../type-aliases/SubscriptionNewHeadsEvent.md)\>

A `Subscription` delivering one block header per new block.

#### Example

```typescript
const sub = await channel.subscribeNewHeads();
sub.on((header) => console.log(header.block_number, header.block_hash));
```

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`subscribeNewHeads`](../../RPC0102/classes/SubscriptionChannel.md#subscribenewheads)

***

### subscribeEvents()

> **subscribeEvents**(`params?`): `Promise`\<[`SubscriptionStarknetEventsEvent`](../../../../type-aliases/SubscriptionStarknetEventsEvent.md)\>

Defined in: [src/channel/ws/subscriptionChannel.ts:215](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L215)

Subscribes to events matching a given filter.

#### Parameters

##### params?

[`SubscribeEventsParams`](../../../../interfaces/SubscribeEventsParams.md) = `{}`

Filters on the emitting address, the event keys, the starting block and the
finality status. All are optional: without any, every event of the network is delivered.

#### Returns

`Promise`\<[`SubscriptionStarknetEventsEvent`](../../../../type-aliases/SubscriptionStarknetEventsEvent.md)\>

A `Subscription` delivering one emitted event at a time.

#### Example

```typescript
const sub = await channel.subscribeEvents({
  fromAddress: '0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7',
  finalityStatus: 'ACCEPTED_ON_L2',
});
sub.on((event) => console.log(event.from_address, event.keys, event.data));
```

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`subscribeEvents`](../../RPC0102/classes/SubscriptionChannel.md#subscribeevents)

***

### subscribeTransactionStatus()

> **subscribeTransactionStatus**(`params`): `Promise`\<[`SubscriptionTransactionStatusEvent`](../../../../type-aliases/SubscriptionTransactionStatusEvent.md)\>

Defined in: [src/channel/ws/subscriptionChannel.ts:244](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L244)

Subscribes to status updates for a specific transaction.

#### Parameters

##### params

[`SubscribeTransactionStatusParams`](../../../../interfaces/SubscribeTransactionStatusParams.md)

The `transactionHash` to follow, and optionally the block to start from.

#### Returns

`Promise`\<[`SubscriptionTransactionStatusEvent`](../../../../type-aliases/SubscriptionTransactionStatusEvent.md)\>

A `Subscription` delivering the transaction's current status, then every change.

#### Example

```typescript
const sub = await channel.subscribeTransactionStatus({ transactionHash: '0x0123...' });
sub.on((update) => console.log(update.status.finality_status));
```

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`subscribeTransactionStatus`](../../RPC0102/classes/SubscriptionChannel.md#subscribetransactionstatus)

***

### subscribeNewTransactionReceipts()

> **subscribeNewTransactionReceipts**(`params?`): `Promise`\<[`SubscriptionNewTransactionReceiptsEvent`](../../../../type-aliases/SubscriptionNewTransactionReceiptsEvent.md)\>

Defined in: [src/channel/ws/subscriptionChannel.ts:270](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L270)

Subscribes to new transaction receipts.

Same filters as [subscribeNewTransactions](../../RPC0102/classes/SubscriptionChannel.md#subscribenewtransactions), but the full receipt is delivered instead of
the transaction.

#### Parameters

##### params?

[`SubscribeNewTransactionReceiptsParams`](../../../../interfaces/SubscribeNewTransactionReceiptsParams.md) = `{}`

Optional filters on the finality status and on the sender addresses.

#### Returns

`Promise`\<[`SubscriptionNewTransactionReceiptsEvent`](../../../../type-aliases/SubscriptionNewTransactionReceiptsEvent.md)\>

A `Subscription` delivering one receipt per matching transaction.

#### Example

```typescript
const sub = await channel.subscribeNewTransactionReceipts({
  finalityStatus: ['ACCEPTED_ON_L2'],
});
sub.on((receipt) => console.log(receipt.transaction_hash, receipt.execution_status));
```

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`subscribeNewTransactionReceipts`](../../RPC0102/classes/SubscriptionChannel.md#subscribenewtransactionreceipts)

***

### subscribeNewTransactions()

> **subscribeNewTransactions**(`params?`): `Promise`\<[`SubscriptionNewTransactionEvent`](../../../../type-aliases/SubscriptionNewTransactionEvent.md)\>

Defined in: [src/channel/ws/subscriptionChannel.ts:297](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L297)

Subscribes to new transactions and to their finality status changes.

One event is fired per status update, so the same transaction can be delivered several times.

#### Parameters

##### params?

[`SubscribeNewTransactionsParams`](../../../../interfaces/SubscribeNewTransactionsParams.md) = `{}`

Optional filters on the finality status (defaults to `['ACCEPTED_ON_L2']`) and
on the sender addresses.

#### Returns

`Promise`\<[`SubscriptionNewTransactionEvent`](../../../../type-aliases/SubscriptionNewTransactionEvent.md)\>

A `Subscription` delivering one transaction per matching status update.

#### Example

```typescript
const sub = await channel.subscribeNewTransactions({
  finalityStatus: ['RECEIVED', 'ACCEPTED_ON_L2'],
});
sub.on((tx) => console.log(tx.transaction_hash, tx.finality_status));
```

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`subscribeNewTransactions`](../../RPC0102/classes/SubscriptionChannel.md#subscribenewtransactions)

***

### restore()

> **restore**(): `Promise`\<`void`\>

Defined in: [src/channel/ws/subscriptionChannel.ts:354](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L354)

Re-issues every live subscription on a freshly reconnected socket.

A subscription that cannot be re-established is **not** put back in the map, and its handle
is closed: otherwise it would keep reporting itself as live while nothing could ever reach
its handler again.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`restore`](../../RPC0102/classes/SubscriptionChannel.md#restore)

***

### unsubscribe()

> **unsubscribe**(`subscriptionId`): `Promise`\<`boolean`\>

Defined in: [src/channel/ws/subscriptionChannel.ts:380](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L380)

**`Internal`**

Unsubscribes from a Starknet subscription.

Prefer `subscription.unsubscribe()`.

#### Parameters

##### subscriptionId

`string`

#### Returns

`Promise`\<`boolean`\>

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`unsubscribe`](../../RPC0102/classes/SubscriptionChannel.md#unsubscribe)

***

### removeSubscription()

> **removeSubscription**(`subscriptionId`): `void`

Defined in: [src/channel/ws/subscriptionChannel.ts:405](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L405)

**`Internal`**

Removes a subscription from the active map.

#### Parameters

##### subscriptionId

`string`

#### Returns

`void`

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`removeSubscription`](../../RPC0102/classes/SubscriptionChannel.md#removesubscription)

***

### waitForUnsubscription()

> **waitForUnsubscription**(`targetId`): `Promise`\<`void`\>

Defined in: [src/channel/ws/subscriptionChannel.ts:418](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L418)

Resolves when a specific subscription is successfully unsubscribed.

#### Parameters

##### targetId

`string`

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`waitForUnsubscription`](../../RPC0102/classes/SubscriptionChannel.md#waitforunsubscription)

***

### close()

> **close**(): `void`

Defined in: [src/channel/ws/subscriptionChannel.ts:448](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/ws/subscriptionChannel.ts#L448)

Stops listening to the transport and settles anything still waiting.

Does **not** close the socket: this channel borrowed it.

#### Returns

`void`

#### Inherited from

[`SubscriptionChannel`](../../RPC0102/classes/SubscriptionChannel.md).[`close`](../../RPC0102/classes/SubscriptionChannel.md#close)

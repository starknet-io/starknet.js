# Class: WebSocketProvider

Defined in: [src/provider/ws.ts:52](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L52)

An `RpcProvider` whose requests and subscriptions share one WebSocket.

The two axes are orthogonal: this is the same versioned `RpcChannel` the HTTP provider uses,
handed a different transport, paired with the `SubscriptionChannel` of the same spec version.
Pairing them here is what makes a version mismatch impossible — the request side and the
subscription side are resolved once, from one value.

WebSocket stays opt-in. `RpcProvider` over HTTP remains the default, and in a browser the
socket earns its keep through subscriptions rather than through requests, where HTTP/2
keep-alive already amortizes connection setup.

## Example

```typescript
const provider = await WebSocketProvider.create({ nodeUrl: 'wss://…/rpc/v0_10' });
const block = await provider.getBlockNumber();
const sub = await provider.subscriptions.subscribeNewHeads();
```

## Extends

- [`RpcProvider`](RpcProvider.md)

## Constructors

### Constructor

> **new WebSocketProvider**(`options`): `WebSocketProvider`

Defined in: [src/provider/ws.ts:59](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L59)

#### Parameters

##### options

[`WebSocketProviderOptions`](../type-aliases/WebSocketProviderOptions.md)

#### Returns

`WebSocketProvider`

#### Overrides

[`RpcProvider`](RpcProvider.md).[`constructor`](RpcProvider.md#constructor)

## Properties

### transport

> `readonly` **transport**: [`WsTransport`](WsTransport.md)

Defined in: [src/provider/ws.ts:54](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L54)

The socket both channels write to. Owned by this provider only when it built it.

***

### subscriptions

> `readonly` **subscriptions**: `AnySubscriptionChannel`

Defined in: [src/provider/ws.ts:57](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L57)

The `starknet_subscribe*` surface, on the same spec version as `channel`.

***

### responseParser

> **responseParser**: [`RPCResponseParser`](RPCResponseParser.md)

Defined in: [src/provider/rpc.ts:74](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L74)

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`responseParser`](RpcProvider.md#responseparser)

***

### channel

> **channel**: [`RpcChannel`](../Starknet.js-API/namespaces/RPC09/classes/RpcChannel.md) \| [`RpcChannel`](../Starknet.js-API/namespaces/RPC0102/classes/RpcChannel.md) \| [`RpcChannel`](../Starknet.js-API/namespaces/RPC0103/classes/RpcChannel.md) \| [`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md) \| [`RpcChannel`](RpcChannel.md)

Defined in: [src/provider/rpc.ts:76](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L76)

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`channel`](RpcProvider.md#channel)

***

### pluginManager

> `readonly` **pluginManager**: [`PluginManager`](PluginManager.md)

Defined in: [src/provider/rpc.ts:84](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L84)

**`Internal`**

Plugin management infrastructure

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`pluginManager`](RpcProvider.md#pluginmanager)

***

### getStateUpdate

> **getStateUpdate**: \{(): `Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>; (`blockIdentifier`): `Promise`\<\{ `block_hash`: `never`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; `old_root?`: `string`; \}\>; (`blockIdentifier`): `Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>; (`blockIdentifier?`, `contractAddresses?`): `Promise`\<[`StateUpdateResponse`](../type-aliases/StateUpdateResponse.md)\>; \}

Defined in: [src/provider/rpc.ts:338](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L338)

Gets the state changes in a specific block (result of executing the requested block)

#### Call Signature

> (): `Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

Gets the state changes in a specific block (result of executing the requested block)
Alternative method name for getStateUpdate with specific overloads

##### Returns

`Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

StateUpdateResponse

#### Call Signature

> (`blockIdentifier`): `Promise`\<\{ `block_hash`: `never`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; `old_root?`: `string`; \}\>

##### Parameters

###### blockIdentifier

`"pre_confirmed"`

##### Returns

`Promise`\<\{ `block_hash`: `never`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; `old_root?`: `string`; \}\>

#### Call Signature

> (`blockIdentifier`): `Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

##### Parameters

###### blockIdentifier

`"latest"`

##### Returns

`Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

#### Call Signature

> (`blockIdentifier?`, `contractAddresses?`): `Promise`\<[`StateUpdateResponse`](../type-aliases/StateUpdateResponse.md)\>

##### Parameters

###### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

###### contractAddresses?

[`BigNumberish`](../type-aliases/BigNumberish.md)[]

##### Returns

`Promise`\<[`StateUpdateResponse`](../type-aliases/StateUpdateResponse.md)\>

#### Param

**blockIdentifier**

block identifier

#### Returns

StateUpdateResponse

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getStateUpdate`](RpcProvider.md#getstateupdate)

## Methods

### create()

> `static` **create**\<`T`\>(`this`, `optionsOrProvider?`): `Promise`\<`T`\>

Defined in: [src/provider/ws.ts:125](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L125)

Probes the node for its spec version, then builds the matching pair of channels.

The transport is created before the probe and handed to the result, so the socket survives
the probe channel being discarded — the reason the transport is a separate value at all.

#### Type Parameters

##### T

`T` *extends* [`RpcProvider`](RpcProvider.md) = `WebSocketProvider`

#### Parameters

##### this

`any`

##### optionsOrProvider?

[`RpcProviderOptions`](../type-aliases/RpcProviderOptions.md)

#### Returns

`Promise`\<`T`\>

#### Overrides

[`RpcProvider`](RpcProvider.md).[`create`](RpcProvider.md#create)

***

### dispose()

> **dispose**(): `void`

Defined in: [src/provider/ws.ts:75](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L75)

Closes the socket when the provider leaves a `using` scope.

Written as a normal method rather than a computed class member on purpose: a computed
`[Symbol.dispose]` is evaluated while the class is being defined, so on a runtime without the
symbol — older browsers the IIFE build targets — the whole module would throw on load, for
callers who never asked for `using`. Assigning to the prototype behind a guard keeps the
failure confined to the feature that needs it.

#### Returns

`void`

***

### \[dispose\]()

> **\[dispose\]**(): `void`

Defined in: [src/provider/ws.ts:169](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/ws.ts#L169)

#### Returns

`void`

***

### use()

> **use**\<`T`\>(`plugin`): `WebSocketProvider` & `T`

Defined in: [src/provider/rpc.ts:178](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L178)

Install a plugin at runtime. Returns the instance typed with plugin methods.

#### Type Parameters

##### T

`T` *extends* `Record`\<`string`, `any`\>

#### Parameters

##### plugin

[`StarknetPlugin`](../interfaces/StarknetPlugin.md)\<`T`, `any`\>

#### Returns

`WebSocketProvider` & `T`

#### Example

```typescript
const provider = new RpcProvider({ nodeUrl: '...' })
  .use(myPlugin());
provider.myMethod(); // typed
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`use`](RpcProvider.md#use)

***

### fetch()

> **fetch**(`method`, `params?`, `id?`): `Promise`\<`any`\>

Defined in: [src/provider/rpc.ts:183](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L183)

Direct RPC method call

#### Parameters

##### method

`string`

RPC method name

##### params?

`object`

method parameters

##### id?

`string` \| `number` = `0`

request ID

#### Returns

`Promise`\<`any`\>

RPC response

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`fetch`](RpcProvider.md#fetch)

***

### getChainId()

> **getChainId**(): `Promise`\<`"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`\>

Defined in: [src/provider/rpc.ts:201](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L201)

Gets the Starknet chain Id

#### Returns

`Promise`\<`"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`\>

the chain Id

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getChainId`](RpcProvider.md#getchainid)

***

### readSpecVersion()

> **readSpecVersion**(): `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` \| `undefined`

Defined in: [src/provider/rpc.ts:205](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L205)

Read channel spec version

#### Returns

`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` \| `undefined`

Spec version string or undefined if not set

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`readSpecVersion`](RpcProvider.md#readspecversion)

***

### getSpecVersion()

> **getSpecVersion**(): `Promise`\<`string`\>

Defined in: [src/provider/rpc.ts:209](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L209)

Get channel spec version

#### Returns

`Promise`\<`string`\>

Promise resolving to spec version

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getSpecVersion`](RpcProvider.md#getspecversion)

***

### setUpSpecVersion()

> **setUpSpecVersion**(): `Promise`\<`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`\>

Defined in: [src/provider/rpc.ts:213](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L213)

Setup channel spec version and return it

#### Returns

`Promise`\<`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`\>

Promise resolving to spec version

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`setUpSpecVersion`](RpcProvider.md#setupspecversion)

***

### getStarknetVersion()

> **getStarknetVersion**(`blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/provider/rpc.ts:217](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L217)

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getStarknetVersion`](RpcProvider.md#getstarknetversion)

***

### getNonceForAddress()

> **getNonceForAddress**(`contractAddress`, `blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/provider/rpc.ts:221](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L221)

Returns the nonce associated with the given address in the given block

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

contract address

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

#### Returns

`Promise`\<`string`\>

the hex nonce

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getNonceForAddress`](RpcProvider.md#getnonceforaddress)

***

### getBlock()

#### Call Signature

> **getBlock**(): `Promise`\<\{ `status`: [`EBlockStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/EBlockStatus.md); `block_hash`: `string`; `parent_hash`: `string`; `block_number`: `number`; `new_root`: `string`; `timestamp`: `number`; `sequencer_address`: `string`; `l1_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l2_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_data_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_da_mode`: [`L1_DA_MODE`](../Starknet.js-API/namespaces/RPC/type-aliases/L1_DA_MODE.md); `starknet_version`: `string`; `event_commitment`: `string`; `transaction_commitment`: `string`; `receipt_commitment`: `string`; `state_diff_commitment`: `string`; `event_count`: `number`; `transaction_count`: `number`; `state_diff_length`: `number`; `transactions`: `string`[]; \}\>

Defined in: [src/provider/rpc.ts:228](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L228)

Gets the header and the transaction hashes of a block (RPC `starknet_getBlockWithTxHashes`).

The response contains the block metadata (hash, number, parent hash, timestamp, status,
gas prices, sequencer address, ...) plus a `transactions` array holding only the **hashes**
of the transactions included in the block — not their content.
To get the full transactions use [getBlockWithTxs](ProviderInterface.md#getblockwithtxs), and for their receipts use
[getBlockWithReceipts](ProviderInterface.md#getblockwithreceipts).

##### Returns

`Promise`\<\{ `status`: [`EBlockStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/EBlockStatus.md); `block_hash`: `string`; `parent_hash`: `string`; `block_number`: `number`; `new_root`: `string`; `timestamp`: `number`; `sequencer_address`: `string`; `l1_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l2_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_data_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_da_mode`: [`L1_DA_MODE`](../Starknet.js-API/namespaces/RPC/type-aliases/L1_DA_MODE.md); `starknet_version`: `string`; `event_commitment`: `string`; `transaction_commitment`: `string`; `receipt_commitment`: `string`; `state_diff_commitment`: `string`; `event_count`: `number`; `transaction_count`: `number`; `state_diff_length`: `number`; `transactions`: `string`[]; \}\>

the block header together with the list of its transaction hashes

##### Example

```typescript
const block = await provider.getBlock('latest');
// {
//   status: 'ACCEPTED_ON_L2',
//   block_hash: '0x3a1b...',
//   block_number: 123456,
//   parent_hash: '0x28f5...',
//   timestamp: 1700000000,
//   sequencer_address: '0x1176a1...',
//   transactions: ['0x1d2c...', '0x5e8f...'],  // transaction hashes only
//   ...
// }

// By block number or hash:
await provider.getBlock(123456);
await provider.getBlock('0x3a1b...');

// Block still being built (fields differ from a closed block):
const pending = await provider.getBlock('pre_confirmed');
```

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlock`](RpcProvider.md#getblock)

#### Call Signature

> **getBlock**(`blockIdentifier`): `Promise`\<\{ `transactions`: `string`[]; `block_number`: `number`; `timestamp`: `number`; `sequencer_address`: `string`; `l1_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l2_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_data_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_da_mode`: [`L1_DA_MODE`](../Starknet.js-API/namespaces/RPC/type-aliases/L1_DA_MODE.md); `starknet_version`: `string`; \}\>

Defined in: [src/provider/rpc.ts:229](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L229)

Gets the header and the transaction hashes of a block (RPC `starknet_getBlockWithTxHashes`).

The response contains the block metadata (hash, number, parent hash, timestamp, status,
gas prices, sequencer address, ...) plus a `transactions` array holding only the **hashes**
of the transactions included in the block — not their content.
To get the full transactions use [getBlockWithTxs](ProviderInterface.md#getblockwithtxs), and for their receipts use
[getBlockWithReceipts](ProviderInterface.md#getblockwithreceipts).

##### Parameters

###### blockIdentifier

`"pre_confirmed"`

which block to fetch. Accepts:
- a block number: `number` or decimal `string` (e.g. `123456`)
- a block hash: hex `string` or `bigint` (e.g. `'0x3a1b...'`)
- a block tag `string`:
  - `'latest'` — the most recent block already accepted on L2
  - `'pre_confirmed'` — the block currently being built, not yet closed (its fields differ:
    no `block_hash`/`status`, hence the dedicated [PreConfirmedBlock](../type-aliases/PreConfirmedBlock.md) return type)
- `null` — resolved as the `'latest'` tag

When omitted, the provider's default block identifier is used (`'latest'`).

##### Returns

`Promise`\<\{ `transactions`: `string`[]; `block_number`: `number`; `timestamp`: `number`; `sequencer_address`: `string`; `l1_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l2_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_data_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_da_mode`: [`L1_DA_MODE`](../Starknet.js-API/namespaces/RPC/type-aliases/L1_DA_MODE.md); `starknet_version`: `string`; \}\>

the block header together with the list of its transaction hashes

##### Example

```typescript
const block = await provider.getBlock('latest');
// {
//   status: 'ACCEPTED_ON_L2',
//   block_hash: '0x3a1b...',
//   block_number: 123456,
//   parent_hash: '0x28f5...',
//   timestamp: 1700000000,
//   sequencer_address: '0x1176a1...',
//   transactions: ['0x1d2c...', '0x5e8f...'],  // transaction hashes only
//   ...
// }

// By block number or hash:
await provider.getBlock(123456);
await provider.getBlock('0x3a1b...');

// Block still being built (fields differ from a closed block):
const pending = await provider.getBlock('pre_confirmed');
```

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlock`](RpcProvider.md#getblock)

#### Call Signature

> **getBlock**(`blockIdentifier`): `Promise`\<\{ `status`: [`EBlockStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/EBlockStatus.md); `block_hash`: `string`; `parent_hash`: `string`; `block_number`: `number`; `new_root`: `string`; `timestamp`: `number`; `sequencer_address`: `string`; `l1_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l2_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_data_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_da_mode`: [`L1_DA_MODE`](../Starknet.js-API/namespaces/RPC/type-aliases/L1_DA_MODE.md); `starknet_version`: `string`; `event_commitment`: `string`; `transaction_commitment`: `string`; `receipt_commitment`: `string`; `state_diff_commitment`: `string`; `event_count`: `number`; `transaction_count`: `number`; `state_diff_length`: `number`; `transactions`: `string`[]; \}\>

Defined in: [src/provider/rpc.ts:230](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L230)

Gets the header and the transaction hashes of a block (RPC `starknet_getBlockWithTxHashes`).

The response contains the block metadata (hash, number, parent hash, timestamp, status,
gas prices, sequencer address, ...) plus a `transactions` array holding only the **hashes**
of the transactions included in the block — not their content.
To get the full transactions use [getBlockWithTxs](ProviderInterface.md#getblockwithtxs), and for their receipts use
[getBlockWithReceipts](ProviderInterface.md#getblockwithreceipts).

##### Parameters

###### blockIdentifier

`"latest"`

which block to fetch. Accepts:
- a block number: `number` or decimal `string` (e.g. `123456`)
- a block hash: hex `string` or `bigint` (e.g. `'0x3a1b...'`)
- a block tag `string`:
  - `'latest'` — the most recent block already accepted on L2
  - `'pre_confirmed'` — the block currently being built, not yet closed (its fields differ:
    no `block_hash`/`status`, hence the dedicated [PreConfirmedBlock](../type-aliases/PreConfirmedBlock.md) return type)
- `null` — resolved as the `'latest'` tag

When omitted, the provider's default block identifier is used (`'latest'`).

##### Returns

`Promise`\<\{ `status`: [`EBlockStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/EBlockStatus.md); `block_hash`: `string`; `parent_hash`: `string`; `block_number`: `number`; `new_root`: `string`; `timestamp`: `number`; `sequencer_address`: `string`; `l1_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l2_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_data_gas_price`: [`RESOURCE_PRICE`](../Starknet.js-API/namespaces/RPC/type-aliases/RESOURCE_PRICE.md); `l1_da_mode`: [`L1_DA_MODE`](../Starknet.js-API/namespaces/RPC/type-aliases/L1_DA_MODE.md); `starknet_version`: `string`; `event_commitment`: `string`; `transaction_commitment`: `string`; `receipt_commitment`: `string`; `state_diff_commitment`: `string`; `event_count`: `number`; `transaction_count`: `number`; `state_diff_length`: `number`; `transactions`: `string`[]; \}\>

the block header together with the list of its transaction hashes

##### Example

```typescript
const block = await provider.getBlock('latest');
// {
//   status: 'ACCEPTED_ON_L2',
//   block_hash: '0x3a1b...',
//   block_number: 123456,
//   parent_hash: '0x28f5...',
//   timestamp: 1700000000,
//   sequencer_address: '0x1176a1...',
//   transactions: ['0x1d2c...', '0x5e8f...'],  // transaction hashes only
//   ...
// }

// By block number or hash:
await provider.getBlock(123456);
await provider.getBlock('0x3a1b...');

// Block still being built (fields differ from a closed block):
const pending = await provider.getBlock('pre_confirmed');
```

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlock`](RpcProvider.md#getblock)

#### Call Signature

> **getBlock**(`blockIdentifier`): `Promise`\<[`GetBlockResponse`](../type-aliases/GetBlockResponse.md)\>

Defined in: [src/provider/rpc.ts:231](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L231)

Gets the header and the transaction hashes of a block (RPC `starknet_getBlockWithTxHashes`).

The response contains the block metadata (hash, number, parent hash, timestamp, status,
gas prices, sequencer address, ...) plus a `transactions` array holding only the **hashes**
of the transactions included in the block — not their content.
To get the full transactions use [getBlockWithTxs](ProviderInterface.md#getblockwithtxs), and for their receipts use
[getBlockWithReceipts](ProviderInterface.md#getblockwithreceipts).

##### Parameters

###### blockIdentifier

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

which block to fetch. Accepts:
- a block number: `number` or decimal `string` (e.g. `123456`)
- a block hash: hex `string` or `bigint` (e.g. `'0x3a1b...'`)
- a block tag `string`:
  - `'latest'` — the most recent block already accepted on L2
  - `'pre_confirmed'` — the block currently being built, not yet closed (its fields differ:
    no `block_hash`/`status`, hence the dedicated [PreConfirmedBlock](../type-aliases/PreConfirmedBlock.md) return type)
- `null` — resolved as the `'latest'` tag

When omitted, the provider's default block identifier is used (`'latest'`).

##### Returns

`Promise`\<[`GetBlockResponse`](../type-aliases/GetBlockResponse.md)\>

the block header together with the list of its transaction hashes

##### Example

```typescript
const block = await provider.getBlock('latest');
// {
//   status: 'ACCEPTED_ON_L2',
//   block_hash: '0x3a1b...',
//   block_number: 123456,
//   parent_hash: '0x28f5...',
//   timestamp: 1700000000,
//   sequencer_address: '0x1176a1...',
//   transactions: ['0x1d2c...', '0x5e8f...'],  // transaction hashes only
//   ...
// }

// By block number or hash:
await provider.getBlock(123456);
await provider.getBlock('0x3a1b...');

// Block still being built (fields differ from a closed block):
const pending = await provider.getBlock('pre_confirmed');
```

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlock`](RpcProvider.md#getblock)

***

### getBlockLatestAccepted()

> **getBlockLatestAccepted**(): `Promise`\<[`BlockHashAndNumber`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BlockHashAndNumber.md)\>

Defined in: [src/provider/rpc.ts:238](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L238)

Get the most recent accepted block hash and number

#### Returns

`Promise`\<[`BlockHashAndNumber`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BlockHashAndNumber.md)\>

Object containing block hash and number

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockLatestAccepted`](RpcProvider.md#getblocklatestaccepted)

***

### getBlockNumber()

> **getBlockNumber**(): `Promise`\<`number`\>

Defined in: [src/provider/rpc.ts:242](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L242)

Get the most recent accepted block number

#### Returns

`Promise`\<`number`\>

Number of the latest block

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockNumber`](RpcProvider.md#getblocknumber)

***

### getBlockWithTxHashes()

> **getBlockWithTxHashes**(`blockIdentifier?`): `Promise`\<`OnlyFirst`\<[`BLOCK_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_WITH_TX_HASHES.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TX_HASHES.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\> \| `OnlyFirst`\<[`PRE_CONFIRMED_BLOCK_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_WITH_TX_HASHES.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TX_HASHES.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\>\>

Defined in: [src/provider/rpc.ts:246](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L246)

Get block information with transaction hashes

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<`OnlyFirst`\<[`BLOCK_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_WITH_TX_HASHES.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TX_HASHES.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\> \| `OnlyFirst`\<[`PRE_CONFIRMED_BLOCK_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_WITH_TX_HASHES.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TX_HASHES`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TX_HASHES.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\>\>

Block with transaction hashes

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockWithTxHashes`](RpcProvider.md#getblockwithtxhashes)

***

### getBlockWithTxs()

> **getBlockWithTxs**(`blockIdentifier?`, `options?`): `Promise`\<`OnlyFirst`\<[`BLOCK_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_WITH_TXS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TXS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\> \| `OnlyFirst`\<[`PRE_CONFIRMED_BLOCK_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_WITH_TXS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TXS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\>\>

Defined in: [src/provider/rpc.ts:250](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L250)

Get block information with full transactions

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### options?

(optional) additional request options
 - includeProofFacts - include proof facts in the transaction response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<`OnlyFirst`\<[`BLOCK_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_WITH_TXS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TXS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\> \| `OnlyFirst`\<[`PRE_CONFIRMED_BLOCK_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_WITH_TXS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_TXS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_TXS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\>\>

Block with full transactions

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockWithTxs`](RpcProvider.md#getblockwithtxs)

***

### waitForBlock()

> **waitForBlock**(`blockIdentifier?`, `retryInterval?`): `Promise`\<`void`\>

Defined in: [src/provider/rpc.ts:260](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L260)

Pause execution until a specified block is created

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `BlockTag.LATEST`

block number or tag

##### retryInterval?

`number` = `5000`

milliseconds between requests (default: 5000)

#### Returns

`Promise`\<`void`\>

#### Example

```typescript
await provider.waitForBlock(12345);
await provider.waitForBlock('latest');
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`waitForBlock`](RpcProvider.md#waitforblock)

***

### getL1GasPrice()

> **getL1GasPrice**(`blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/provider/rpc.ts:290](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L290)

Gets the price of l1 gas in the block

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<`string`\>

gas price of the block

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getL1GasPrice`](RpcProvider.md#getl1gasprice)

***

### getGasPrices()

> **getGasPrices**(`blockIdentifier?`): `Promise`\<[`GasPrices`](../type-aliases/GasPrices.md)\>

Defined in: [src/provider/rpc.ts:306](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L306)

Get the gas prices related to a block.

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<[`GasPrices`](../type-aliases/GasPrices.md)\>

an object with l1DataGasPrice, l1GasPrice, l2GasPrice properties (all bigint type).

#### Example

```ts
const result = await myProvider.getGasPrices();
// result = { l1DataGasPrice: 3039n, l1GasPrice: 55590341542890n, l2GasPrice: 8441845008n }
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getGasPrices`](RpcProvider.md#getgasprices)

***

### getL1MessageHash()

> **getL1MessageHash**(`l2TxHash`): `Promise`\<`string`\>

Defined in: [src/provider/rpc.ts:312](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L312)

Get L1 message hash from L2 transaction hash

#### Parameters

##### l2TxHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

L2 transaction hash

#### Returns

`Promise`\<`string`\>

Hex string of L1 message hash

#### Example

In Sepolia Testnet :
```typescript
const result = provider.getL1MessageHash('0x28dfc05eb4f261b37ddad451ff22f1d08d4e3c24dc646af0ec69fa20e096819');
// result = '0x55b3f8b6e607fffd9b4d843dfe8f9b5c05822cd94fcad8797deb01d77805532a'
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getL1MessageHash`](RpcProvider.md#getl1messagehash)

***

### getBlockWithReceipts()

> **getBlockWithReceipts**(`blockIdentifier?`, `options?`): `Promise`\<`OnlyFirst`\<[`BLOCK_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_WITH_RECEIPTS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_RECEIPTS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\> \| `OnlyFirst`\<[`PRE_CONFIRMED_BLOCK_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_WITH_RECEIPTS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_RECEIPTS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\>\>

Defined in: [src/provider/rpc.ts:328](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L328)

Get block information with transaction receipts

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### options?

(optional) additional request options
 - includeProofFacts - include proof facts in the transaction response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<`OnlyFirst`\<[`BLOCK_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_WITH_RECEIPTS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_RECEIPTS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\> \| `OnlyFirst`\<[`PRE_CONFIRMED_BLOCK_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_WITH_RECEIPTS.md), `object` & [`BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_HEADER.md) & [`BLOCK_BODY_WITH_RECEIPTS`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BLOCK_BODY_WITH_RECEIPTS.md) & [`PRE_CONFIRMED_BLOCK_HEADER`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/PRE_CONFIRMED_BLOCK_HEADER.md)\>\>

Block with transaction receipts

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockWithReceipts`](RpcProvider.md#getblockwithreceipts)

***

### getBlockStateUpdate()

#### Call Signature

> **getBlockStateUpdate**(): `Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

Defined in: [src/provider/rpc.ts:340](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L340)

Gets the state changes in a specific block (result of executing the requested block)
Alternative method name for getStateUpdate with specific overloads

##### Returns

`Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

StateUpdateResponse

##### Inherited from

`RpcProvider.getBlockStateUpdate`

#### Call Signature

> **getBlockStateUpdate**(`blockIdentifier`): `Promise`\<\{ `block_hash`: `never`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; `old_root?`: `string`; \}\>

Defined in: [src/provider/rpc.ts:341](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L341)

Gets the state changes in a specific block (result of executing the requested block)
Alternative method name for getStateUpdate with specific overloads

##### Parameters

###### blockIdentifier

`"pre_confirmed"`

##### Returns

`Promise`\<\{ `block_hash`: `never`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; `old_root?`: `string`; \}\>

StateUpdateResponse

##### Inherited from

`RpcProvider.getBlockStateUpdate`

#### Call Signature

> **getBlockStateUpdate**(`blockIdentifier`): `Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

Defined in: [src/provider/rpc.ts:344](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L344)

Gets the state changes in a specific block (result of executing the requested block)
Alternative method name for getStateUpdate with specific overloads

##### Parameters

###### blockIdentifier

`"latest"`

##### Returns

`Promise`\<\{ `block_hash`: `string`; `new_root`: `string`; `old_root`: `string`; `state_diff`: \{ `storage_diffs`: `object`[]; `deprecated_declared_classes`: `string`[]; `declared_classes`: `object`[]; `deployed_contracts`: `object`[]; `replaced_classes`: `object`[]; `nonces`: `object`[]; `migrated_compiled_classes?`: `object`[]; \}; \}\>

StateUpdateResponse

##### Inherited from

`RpcProvider.getBlockStateUpdate`

#### Call Signature

> **getBlockStateUpdate**(`blockIdentifier?`, `contractAddresses?`): `Promise`\<[`StateUpdateResponse`](../type-aliases/StateUpdateResponse.md)\>

Defined in: [src/provider/rpc.ts:345](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L345)

Gets the state changes in a specific block (result of executing the requested block)
Alternative method name for getStateUpdate with specific overloads

##### Parameters

###### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

###### contractAddresses?

[`BigNumberish`](../type-aliases/BigNumberish.md)[]

##### Returns

`Promise`\<[`StateUpdateResponse`](../type-aliases/StateUpdateResponse.md)\>

StateUpdateResponse

##### Inherited from

`RpcProvider.getBlockStateUpdate`

***

### getBlockTransactionsTraces()

> **getBlockTransactionsTraces**(`blockIdentifier?`, `options?`): `Promise`\<[`BlockTransactionsTraces`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BlockTransactionsTraces.md) \| `BlockTransactionsTracesWithInitialReads`\>

Defined in: [src/provider/rpc.ts:356](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L356)

Get transaction traces for all transactions in a block

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### options?

(optional) additional request options
 - returnInitialReads - include initial storage reads in the trace response (RPC 0.10.1+)

###### returnInitialReads?

`boolean`

#### Returns

`Promise`\<[`BlockTransactionsTraces`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/BlockTransactionsTraces.md) \| `BlockTransactionsTracesWithInitialReads`\>

Array of transaction traces

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockTransactionsTraces`](RpcProvider.md#getblocktransactionstraces)

***

### getBlockTransactionCount()

> **getBlockTransactionCount**(`blockIdentifier?`): `Promise`\<`number`\>

Defined in: [src/provider/rpc.ts:366](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L366)

Get the number of transactions in a block

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<`number`\>

Transaction count

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBlockTransactionCount`](RpcProvider.md#getblocktransactioncount)

***

### getTransaction()

> **getTransaction**(`txHash`, `options?`): `Promise`\<[`INVOKE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V0.md) & `object` \| [`INVOKE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V1.md) & `object` \| [`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V3.md) & `object` \| `object` & [`FUNCTION_CALL`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/FUNCTION_CALL.md) & `object` \| [`DECLARE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V0.md) & `object` \| [`DECLARE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V1.md) & `object` \| [`DECLARE_TXN_V2`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V2.md) & `object` \| [`DECLARE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V3.md) & `object` \| [`DEPLOY_TXN`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_TXN.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V1.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V3.md) & `object`\>

Defined in: [src/provider/rpc.ts:370](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L370)

Gets the transaction information from a tx id.

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### options?

(optional) additional request options
 - includeProofFacts - include proof facts in the transaction response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<[`INVOKE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V0.md) & `object` \| [`INVOKE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V1.md) & `object` \| [`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V3.md) & `object` \| `object` & [`FUNCTION_CALL`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/FUNCTION_CALL.md) & `object` \| [`DECLARE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V0.md) & `object` \| [`DECLARE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V1.md) & `object` \| [`DECLARE_TXN_V2`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V2.md) & `object` \| [`DECLARE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V3.md) & `object` \| [`DEPLOY_TXN`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_TXN.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V1.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V3.md) & `object`\>

the transaction object { transaction_id, status, transaction, block_number?, block_number?, transaction_index?, transaction_failure_reason? }

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransaction`](RpcProvider.md#gettransaction)

***

### getTransactionByHash()

> **getTransactionByHash**(`txHash`, `options?`): `Promise`\<[`INVOKE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V0.md) & `object` \| [`INVOKE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V1.md) & `object` \| [`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V3.md) & `object` \| `object` & [`FUNCTION_CALL`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/FUNCTION_CALL.md) & `object` \| [`DECLARE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V0.md) & `object` \| [`DECLARE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V1.md) & `object` \| [`DECLARE_TXN_V2`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V2.md) & `object` \| [`DECLARE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V3.md) & `object` \| [`DEPLOY_TXN`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_TXN.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V1.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V3.md) & `object`\>

Defined in: [src/provider/rpc.ts:374](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L374)

Gets the transaction information from a tx hash (alias for getTransaction)

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

transaction hash

##### options?

(optional) additional request options
 - includeProofFacts - include proof facts in the transaction response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<[`INVOKE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V0.md) & `object` \| [`INVOKE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V1.md) & `object` \| [`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V3.md) & `object` \| `object` & [`FUNCTION_CALL`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/FUNCTION_CALL.md) & `object` \| [`DECLARE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V0.md) & `object` \| [`DECLARE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V1.md) & `object` \| [`DECLARE_TXN_V2`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V2.md) & `object` \| [`DECLARE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V3.md) & `object` \| [`DEPLOY_TXN`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_TXN.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V1.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V3.md) & `object`\>

Transaction information

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransactionByHash`](RpcProvider.md#gettransactionbyhash)

***

### getTransactionByBlockIdAndIndex()

> **getTransactionByBlockIdAndIndex**(`blockIdentifier`, `index`, `options?`): `Promise`\<[`INVOKE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V0.md) & `object` \| [`INVOKE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V1.md) & `object` \| [`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V3.md) & `object` \| `object` & [`FUNCTION_CALL`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/FUNCTION_CALL.md) & `object` \| [`DECLARE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V0.md) & `object` \| [`DECLARE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V1.md) & `object` \| [`DECLARE_TXN_V2`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V2.md) & `object` \| [`DECLARE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V3.md) & `object` \| [`DEPLOY_TXN`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_TXN.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V1.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V3.md) & `object`\>

Defined in: [src/provider/rpc.ts:384](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L384)

Gets transaction by block identifier and index

#### Parameters

##### blockIdentifier

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### index

`number`

transaction index in the block

##### options?

(optional) additional request options
 - includeProofFacts - include proof facts in the transaction response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<[`INVOKE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V0.md) & `object` \| [`INVOKE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V1.md) & `object` \| [`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/INVOKE_TXN_V3.md) & `object` \| `object` & [`FUNCTION_CALL`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/FUNCTION_CALL.md) & `object` \| [`DECLARE_TXN_V0`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V0.md) & `object` \| [`DECLARE_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V1.md) & `object` \| [`DECLARE_TXN_V2`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V2.md) & `object` \| [`DECLARE_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DECLARE_TXN_V3.md) & `object` \| [`DEPLOY_TXN`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_TXN.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V1.md) & `object` \| [`DEPLOY_ACCOUNT_TXN_V3`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/DEPLOY_ACCOUNT_TXN_V3.md) & `object`\>

Transaction information

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransactionByBlockIdAndIndex`](RpcProvider.md#gettransactionbyblockidandindex)

***

### getTransactionReceipt()

> **getTransactionReceipt**(`txHash`): `Promise`\<[`GetTransactionReceiptResponse`](../type-aliases/GetTransactionReceiptResponse.md)\>

Defined in: [src/provider/rpc.ts:395](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L395)

Gets the transaction receipt from a tx hash.

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`Promise`\<[`GetTransactionReceiptResponse`](../type-aliases/GetTransactionReceiptResponse.md)\>

the transaction receipt object

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransactionReceipt`](RpcProvider.md#gettransactionreceipt)

***

### getTransactionTrace()

#### Call Signature

> **getTransactionTrace**\<`V`\>(`txHash`): `Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/type-aliases/TRANSACTION_TRACE.md) : [`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/TRANSACTION_TRACE.md)\>

Defined in: [src/provider/rpc.ts:402](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L402)

Gets the transaction trace

##### Type Parameters

###### V

`V` *extends* `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` = `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`

##### Parameters

###### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

transaction hash

##### Returns

`Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/type-aliases/TRANSACTION_TRACE.md) : [`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/TRANSACTION_TRACE.md)\>

Transaction trace

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransactionTrace`](RpcProvider.md#gettransactiontrace)

#### Call Signature

> **getTransactionTrace**(`txHash`): `Promise`\<[`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/TRANSACTION_TRACE.md) \| [`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/type-aliases/TRANSACTION_TRACE.md)\>

Defined in: [src/provider/rpc.ts:407](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L407)

##### Parameters

###### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### Returns

`Promise`\<[`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/TRANSACTION_TRACE.md) \| [`TRANSACTION_TRACE`](../Starknet.js-API/namespaces/RPC/type-aliases/TRANSACTION_TRACE.md)\>

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransactionTrace`](RpcProvider.md#gettransactiontrace)

***

### getTransactionStatus()

> **getTransactionStatus**(`transactionHash`): `Promise`\<[`TXN_STATUS_RESULT`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/TXN_STATUS_RESULT.md)\>

Defined in: [src/provider/rpc.ts:416](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L416)

Get the status of a transaction

#### Parameters

##### transactionHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

transaction hash

#### Returns

`Promise`\<[`TXN_STATUS_RESULT`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/TXN_STATUS_RESULT.md)\>

Transaction status

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getTransactionStatus`](RpcProvider.md#gettransactionstatus)

***

### getSimulateTransaction()

> **getSimulateTransaction**(`invocations`, `options?`): `Promise`\<[`SimulateTransactionOverheadResponse`](../type-aliases/SimulateTransactionOverheadResponse.md)\>

Defined in: [src/provider/rpc.ts:420](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L420)

Simulates the transaction and returns the transaction trace and estimated fee.

#### Parameters

##### invocations

[`AccountInvocations`](../type-aliases/AccountInvocations.md)

AccountInvocations - Complete invocations array with account details

##### options?

[`getSimulateTransactionOptions`](../type-aliases/getSimulateTransactionOptions.md)

getSimulateTransactionOptions
 - (optional) blockIdentifier - block identifier
 - (optional) skipValidate - skip cairo __validate__ method
 - (optional) skipExecute - skip cairo __execute__ method
 - (optional) returnInitialReads - include initial storage reads in the trace response (RPC 0.10.1+)

#### Returns

`Promise`\<[`SimulateTransactionOverheadResponse`](../type-aliases/SimulateTransactionOverheadResponse.md)\>

an array of transaction trace and estimated fee

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getSimulateTransaction`](RpcProvider.md#getsimulatetransaction)

***

### waitForTransaction()

> **waitForTransaction**(`txHash`, `options?`): `Promise`\<[`GetTransactionReceiptResponse`](../type-aliases/GetTransactionReceiptResponse.md)\>

Defined in: [src/provider/rpc.ts:430](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L430)

Wait for the transaction to be accepted

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

transaction hash

##### options?

[`waitForTransactionOptions`](../type-aliases/waitForTransactionOptions.md)

waitForTransactionOptions
- (optional) retryInterval: number | undefined;
- (optional) successStates: TransactionStatus[] | undefined;

#### Returns

`Promise`\<[`GetTransactionReceiptResponse`](../type-aliases/GetTransactionReceiptResponse.md)\>

GetTransactionReceiptResponse

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`waitForTransaction`](RpcProvider.md#waitfortransaction)

***

### getStorageAt()

> **getStorageAt**(`contractAddress`, `key`, `blockIdentifier?`, `responseFlags?`): `Promise`\<[`STORAGE_RESULT`](../Starknet.js-API/namespaces/RPC/type-aliases/STORAGE_RESULT.md)\>

Defined in: [src/provider/rpc.ts:442](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L442)

Get the value stored in one storage slot of a contract.

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

contract address

##### key

[`BigNumberish`](../type-aliases/BigNumberish.md)

address of the storage slot. For a variable that holds one felt, it is
`hash.starknetKeccak(name)`. For the other cases, see the
[Cairo book](https://www.starknet.io/cairo-book/ch101-01-00-contract-storage.html#addresses-of-storage-variables).

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### responseFlags?

`"INCLUDE_LAST_UPDATE_BLOCK"`[]

`['INCLUDE_LAST_UPDATE_BLOCK']` also gives the last block that
modified the slot. It needs a node that uses RPC spec 0.10. With RPC spec 0.9, the flag is
ignored and `last_update_block` is 0.

#### Returns

`Promise`\<[`STORAGE_RESULT`](../Starknet.js-API/namespaces/RPC/type-aliases/STORAGE_RESULT.md)\>

`value` and `last_update_block`, which is 0 without `INCLUDE_LAST_UPDATE_BLOCK`

#### Example

```typescript
const result = await provider.getStorageAt(contractAddress, hash.starknetKeccak('balance'));
// result = { value: '0x64', last_update_block: 0 }
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getStorageAt`](RpcProvider.md#getstorageat)

***

### getClassHashAt()

> **getClassHashAt**(`contractAddress`, `blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/provider/rpc.ts:457](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L457)

Returns the contract class hash in the given block for the contract deployed at the given address

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

contract address

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<`string`\>

Class hash

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getClassHashAt`](RpcProvider.md#getclasshashat)

***

### getClassByHash()

> **getClassByHash**(`classHash`): `Promise`\<[`LegacyContractClass`](../type-aliases/LegacyContractClass.md) \| `Omit`\<[`CompiledSierra`](../type-aliases/CompiledSierra.md), `"sierra_program_debug_info"`\>\>

Defined in: [src/provider/rpc.ts:461](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L461)

Returns the contract class deployed under the given class hash.

#### Parameters

##### classHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

class hash

#### Returns

`Promise`\<[`LegacyContractClass`](../type-aliases/LegacyContractClass.md) \| `Omit`\<[`CompiledSierra`](../type-aliases/CompiledSierra.md), `"sierra_program_debug_info"`\>\>

Contract class of compiled contract

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getClassByHash`](RpcProvider.md#getclassbyhash)

***

### getClass()

> **getClass**(`classHash`, `blockIdentifier?`): `Promise`\<[`LegacyContractClass`](../type-aliases/LegacyContractClass.md) \| `Omit`\<[`CompiledSierra`](../type-aliases/CompiledSierra.md), `"sierra_program_debug_info"`\>\>

Defined in: [src/provider/rpc.ts:465](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L465)

Get contract class by hash with optional block identifier

#### Parameters

##### classHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

class hash

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<[`LegacyContractClass`](../type-aliases/LegacyContractClass.md) \| `Omit`\<[`CompiledSierra`](../type-aliases/CompiledSierra.md), `"sierra_program_debug_info"`\>\>

Contract class

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getClass`](RpcProvider.md#getclass)

***

### getClassAt()

> **getClassAt**(`contractAddress`, `blockIdentifier?`): `Promise`\<[`LegacyContractClass`](../type-aliases/LegacyContractClass.md) \| `Omit`\<[`CompiledSierra`](../type-aliases/CompiledSierra.md), `"sierra_program_debug_info"`\>\>

Defined in: [src/provider/rpc.ts:471](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L471)

Gets the contract class of the deployed contract.

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

contract address

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<[`LegacyContractClass`](../type-aliases/LegacyContractClass.md) \| `Omit`\<[`CompiledSierra`](../type-aliases/CompiledSierra.md), `"sierra_program_debug_info"`\>\>

Contract class of compiled contract

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getClassAt`](RpcProvider.md#getclassat)

***

### getContractVersion()

#### Call Signature

> **getContractVersion**(`contractAddress`, `classHash?`, `options?`): `Promise`\<[`ContractVersion`](../type-aliases/ContractVersion.md)\>

Defined in: [src/provider/rpc.ts:477](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L477)

Gets the contract version from the provided address

##### Parameters

###### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

string

###### classHash?

`undefined`

undefined

###### options?

[`getContractVersionOptions`](../type-aliases/getContractVersionOptions.md)

getContractVersionOptions
  - (optional) compiler - (default true) read the major version of the compiler in the Sierra
    program (undefined when unknown, for example a compiler newer than 2.x)
  - (optional) blockIdentifier - block identifier

##### Returns

`Promise`\<[`ContractVersion`](../type-aliases/ContractVersion.md)\>

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getContractVersion`](RpcProvider.md#getcontractversion)

#### Call Signature

> **getContractVersion**(`contractAddress`, `classHash`, `options?`): `Promise`\<[`ContractVersion`](../type-aliases/ContractVersion.md)\>

Defined in: [src/provider/rpc.ts:482](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L482)

Gets the contract version from the provided address

##### Parameters

###### contractAddress

`undefined`

undefined

###### classHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

###### options?

[`getContractVersionOptions`](../type-aliases/getContractVersionOptions.md)

getContractVersionOptions
  - (optional) compiler - (default true) read the major version of the compiler in the Sierra
    program (undefined when unknown, for example a compiler newer than 2.x)
  - (optional) blockIdentifier - block identifier

##### Returns

`Promise`\<[`ContractVersion`](../type-aliases/ContractVersion.md)\>

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getContractVersion`](RpcProvider.md#getcontractversion)

***

### ~~getInvokeEstimateFee()~~

> **getInvokeEstimateFee**(`invocation`, `details`, `blockIdentifier?`, `skipValidate?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/provider/rpc.ts:558](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L558)

Estimates the fee for a given INVOKE transaction

#### Parameters

##### invocation

[`Invocation`](../type-aliases/Invocation.md)

the invocation object containing:
- contractAddress - the address of the contract
- entrypoint - (optional) the entrypoint of the contract
- calldata - (optional, defaults to []) the calldata
- signature - (optional, defaults to []) the signature

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

optional details containing:
- nonce - optional nonce
- version - optional version

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

(optional) block identifier

##### skipValidate?

`boolean`

(optional) skip cairo __validate__ method

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

the estimated fee

#### Deprecated

This method only calls `getEstimateFeeBulk` with one transaction. Use
[getEstimateFeeBulk](RpcProvider.md#getestimatefeebulk) instead (see the example).
This method will be removed in a future major version, not before v13.

#### Example

```typescript
const feeEstimate = await provider.getInvokeEstimateFee(invocation, details);
// Equivalent to:
const [feeEstimate] = await provider.getEstimateFeeBulk([{ type: TransactionType.INVOKE, ...invocation, ...details }]);
```

#### Remarks

This method is an alias that calls getEstimateFeeBulk with a single transaction

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getInvokeEstimateFee`](RpcProvider.md#getinvokeestimatefee)

***

### ~~getDeclareEstimateFee()~~

> **getDeclareEstimateFee**(`invocation`, `details`, `blockIdentifier?`, `skipValidate?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/provider/rpc.ts:596](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L596)

Estimates the fee for a given DECLARE transaction

#### Parameters

##### invocation

[`DeclareContractTransaction`](../type-aliases/DeclareContractTransaction.md)

transaction payload to be declared containing:
- compiled contract code
- sender address
- signature - (defaults to []) the signature

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

optional details containing:
- nonce
- version - optional version

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

(optional) block identifier

##### skipValidate?

`boolean`

(optional) skip cairo __validate__ method

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

the estimated fee

#### Deprecated

This method only calls `getEstimateFeeBulk` with one transaction. Use
[getEstimateFeeBulk](RpcProvider.md#getestimatefeebulk) instead (see the example).
This method will be removed in a future major version, not before v13.

#### Example

```typescript
const feeEstimate = await provider.getDeclareEstimateFee(transaction, details);
// Equivalent to:
const [feeEstimate] = await provider.getEstimateFeeBulk([{ type: TransactionType.DECLARE, ...transaction, ...details }]);
```

#### Remarks

This method is an alias that calls getEstimateFeeBulk with a single transaction

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getDeclareEstimateFee`](RpcProvider.md#getdeclareestimatefee)

***

### ~~getDeployAccountEstimateFee()~~

> **getDeployAccountEstimateFee**(`invocation`, `details`, `blockIdentifier?`, `skipValidate?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/provider/rpc.ts:635](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L635)

Estimates the fee for a given DEPLOY_ACCOUNT transaction

#### Parameters

##### invocation

[`DeployAccountContractTransaction`](../type-aliases/DeployAccountContractTransaction.md)

transaction payload to be deployed containing:
- classHash
- constructorCalldata
- addressSalt
- signature - (defaults to []) the signature

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

optional details containing:
- nonce
- version - optional version

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

(optional) block identifier

##### skipValidate?

`boolean`

(optional) skip cairo __validate__ method

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

the estimated fee

#### Deprecated

This method only calls `getEstimateFeeBulk` with one transaction. Use
[getEstimateFeeBulk](RpcProvider.md#getestimatefeebulk) instead (see the example).
This method will be removed in a future major version, not before v13.

#### Example

```typescript
const feeEstimate = await provider.getDeployAccountEstimateFee(transaction, details);
// Equivalent to:
const [feeEstimate] = await provider.getEstimateFeeBulk([{ type: TransactionType.DEPLOY_ACCOUNT, ...transaction, ...details }]);
```

#### Remarks

This method is an alias that calls getEstimateFeeBulk with a single transaction

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getDeployAccountEstimateFee`](RpcProvider.md#getdeployaccountestimatefee)

***

### getEstimateFeeBulk()

> **getEstimateFeeBulk**(`invocations`, `options?`): `Promise`\<[`EstimateFeeResponseBulkOverhead`](../type-aliases/EstimateFeeResponseBulkOverhead.md)\>

Defined in: [src/provider/rpc.ts:649](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L649)

Estimates the fee for a list of INVOKE transaction

#### Parameters

##### invocations

[`AccountInvocations`](../type-aliases/AccountInvocations.md)

AccountInvocations - Complete invocations array with account details

##### options?

[`getEstimateFeeBulkOptions`](../type-aliases/getEstimateFeeBulkOptions.md)

getEstimateFeeBulkOptions
- (optional) blockIdentifier - BlockIdentifier

#### Returns

`Promise`\<[`EstimateFeeResponseBulkOverhead`](../type-aliases/EstimateFeeResponseBulkOverhead.md)\>

the estimated fee

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getEstimateFeeBulk`](RpcProvider.md#getestimatefeebulk)

***

### invokeFunction()

> **invokeFunction**(`functionInvocation`, `details`): `Promise`\<\{ `transaction_hash`: `string`; \}\>

Defined in: [src/provider/rpc.ts:658](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L658)

Invokes a function on starknet

#### Parameters

##### functionInvocation

[`Invocation`](../type-aliases/Invocation.md)

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

optional details containing:
- nonce - optional nonce
- version - optional version

#### Returns

`Promise`\<\{ `transaction_hash`: `string`; \}\>

response from addTransaction

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`invokeFunction`](RpcProvider.md#invokefunction)

***

### invokeSignedTx()

> **invokeSignedTx**(`transaction`): `Promise`\<\{ `transaction_hash`: `string`; \}\>

Defined in: [src/provider/rpc.ts:690](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L690)

Submit a pre-signed INVOKE_TXN_V3 transaction to the network.

Broadcasts a transaction previously built and signed by `Account.getSignedTransaction()`.
Fees are already included in the signed transaction and will not be re-estimated.

#### Parameters

##### transaction

[`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/type-aliases/INVOKE_TXN_V3.md)

A fully signed `RPC.INVOKE_TXN_V3` object, as returned by `Account.getSignedTransaction()`

#### Returns

`Promise`\<\{ `transaction_hash`: `string`; \}\>

The transaction hash if `waitMode` is disabled (default), or the transaction receipt if `waitMode` is enabled.

#### Remarks

- The transaction must be signed before calling this method ; use `Account.getSignedTransaction()` to produce it.
- Resubmitting the same signed transaction (same nonce) will be rejected by the network.
- If `waitMode` is enabled on the provider, this method waits for the transaction to be included in a block before returning.

#### Example

```typescript
const signedTx = await account.getSignedTransaction([
  { contractAddress: erc20Address, entrypoint: 'transfer', calldata: [recipient, amount, 0] }
]);
// inspect or store signedTx, then submit when ready:
const { transaction_hash } = await provider.invokeSignedTx(signedTx);
await provider.waitForTransaction(transaction_hash);
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`invokeSignedTx`](RpcProvider.md#invokesignedtx)

***

### declareContract()

> **declareContract**(`transaction`, `details`): `Promise`\<\{ `class_hash`: `string`; `transaction_hash`: `string`; \}\>

Defined in: [src/provider/rpc.ts:694](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L694)

Declares a given compiled contract (json) to starknet

#### Parameters

##### transaction

[`DeclareContractTransaction`](../type-aliases/DeclareContractTransaction.md)

transaction payload to be deployed containing:
- compiled contract code
- sender address
- signature

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

Invocation Details containing:
- nonce
- optional version

#### Returns

`Promise`\<\{ `class_hash`: `string`; `transaction_hash`: `string`; \}\>

a confirmation of sending a transaction on the starknet contract

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`declareContract`](RpcProvider.md#declarecontract)

***

### deployAccountContract()

> **deployAccountContract**(`transaction`, `details`): `Promise`\<\{ `contract_address`: `string`; `transaction_hash`: `string`; \}\>

Defined in: [src/provider/rpc.ts:701](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L701)

Deploys a given compiled Account contract (json) to starknet

#### Parameters

##### transaction

[`DeployAccountContractTransaction`](../type-aliases/DeployAccountContractTransaction.md)

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

#### Returns

`Promise`\<\{ `contract_address`: `string`; `transaction_hash`: `string`; \}\>

a confirmation of sending a transaction on the starknet contract

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`deployAccountContract`](RpcProvider.md#deployaccountcontract)

***

### callContract()

> **callContract**(`call`, `blockIdentifier?`): `Promise`\<`string`[]\>

Defined in: [src/provider/rpc.ts:708](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L708)

Calls a function on the Starknet contract.

#### Parameters

##### call

[`Call`](../type-aliases/Call.md)

transaction to be called

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<`string`[]\>

the result of the function on the smart contract.

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`callContract`](RpcProvider.md#callcontract)

***

### estimateMessageFee()

#### Call Signature

> **estimateMessageFee**\<`V`\>(`message`, `blockIdentifier?`): `Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/type-aliases/FEE_ESTIMATE.md) : [`MESSAGE_FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/MESSAGE_FEE_ESTIMATE.md)\>

Defined in: [src/provider/rpc.ts:712](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L712)

Estimate the fee for a message from L1

##### Type Parameters

###### V

`V` *extends* `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` = `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`

##### Parameters

###### message

[`MSG_FROM_L1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/MSG_FROM_L1.md)

L1 message

###### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### Returns

`Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/type-aliases/FEE_ESTIMATE.md) : [`MESSAGE_FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/MESSAGE_FEE_ESTIMATE.md)\>

Fee estimate

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`estimateMessageFee`](RpcProvider.md#estimatemessagefee)

#### Call Signature

> **estimateMessageFee**(`message`, `blockIdentifier?`): `Promise`\<[`MESSAGE_FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/MESSAGE_FEE_ESTIMATE.md) \| [`FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/type-aliases/FEE_ESTIMATE.md)\>

Defined in: [src/provider/rpc.ts:718](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L718)

##### Parameters

###### message

[`MSG_FROM_L1`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/MSG_FROM_L1.md)

###### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

##### Returns

`Promise`\<[`MESSAGE_FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/MESSAGE_FEE_ESTIMATE.md) \| [`FEE_ESTIMATE`](../Starknet.js-API/namespaces/RPC/type-aliases/FEE_ESTIMATE.md)\>

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`estimateMessageFee`](RpcProvider.md#estimatemessagefee)

***

### getSyncingStats()

> **getSyncingStats**(): `Promise`\<[`Syncing`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/Syncing.md)\>

Defined in: [src/provider/rpc.ts:729](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L729)

Get node synchronization status

#### Returns

`Promise`\<[`Syncing`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/Syncing.md)\>

Sync status or false if not syncing

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getSyncingStats`](RpcProvider.md#getsyncingstats)

***

### getEvents()

#### Call Signature

> **getEvents**\<`V`\>(`eventFilter`): `Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/type-aliases/EVENTS_CHUNK.md) : [`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/EVENTS_CHUNK.md)\>

Defined in: [src/provider/rpc.ts:733](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L733)

Get events matching the given filter

##### Type Parameters

###### V

`V` *extends* `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` = `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`

##### Parameters

###### eventFilter

`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`EventFilter`](../Starknet.js-API/namespaces/RPC/type-aliases/EventFilter.md) : [`EventFilter`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/EventFilter.md)

event filter

##### Returns

`Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/type-aliases/EVENTS_CHUNK.md) : [`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/EVENTS_CHUNK.md)\>

Events and pagination info

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getEvents`](RpcProvider.md#getevents)

#### Call Signature

> **getEvents**(`eventFilter`): `Promise`\<[`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/EVENTS_CHUNK.md) \| [`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/type-aliases/EVENTS_CHUNK.md)\>

Defined in: [src/provider/rpc.ts:736](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L736)

##### Parameters

###### eventFilter

[`EventFilter`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/EventFilter.md) \| [`EventFilter`](../Starknet.js-API/namespaces/RPC/type-aliases/EventFilter.md)

##### Returns

`Promise`\<[`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/EVENTS_CHUNK.md) \| [`EVENTS_CHUNK`](../Starknet.js-API/namespaces/RPC/type-aliases/EVENTS_CHUNK.md)\>

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getEvents`](RpcProvider.md#getevents)

***

### verifyMessageInStarknet()

> **verifyMessageInStarknet**(`message`, `signature`, `accountAddress`, `signatureVerificationFunctionName?`, `signatureVerificationResponse?`): `Promise`\<`boolean`\>

Defined in: [src/provider/rpc.ts:751](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L751)

Verify in Starknet a signature of a TypedData object or of a given hash.

#### Parameters

##### message

[`TypedData`](../Starknet.js-API/namespaces/RPC/interfaces/TypedData.md) \| [`BigNumberish`](../type-aliases/BigNumberish.md)

TypedData object to be verified, or message hash to be verified.

##### signature

[`Signature`](../type-aliases/Signature.md)

signature of the message.

##### accountAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

address of the account that has signed the message.

##### signatureVerificationFunctionName?

`string`

if account contract with non standard account verification function name.

##### signatureVerificationResponse?

if account contract with non standard response of verification function.

###### okResponse

`string`[]

###### nokResponse

`string`[]

###### error

`string`[]

#### Returns

`Promise`\<`boolean`\>

```typescript
const myTypedMessage: TypedMessage = .... ;
const messageHash = typedData.getMessageHash(myTypedMessage,accountAddress);
const sign: WeierstrassSignatureType = ec.starkCurve.sign(messageHash, privateKey);
const accountAddress = "0x43b7240d227aa2fb8434350b3321c40ac1b88c7067982549e7609870621b535";
const result1 = await myRpcProvider.verifyMessageInStarknet(myTypedMessage, sign, accountAddress);
const result2 = await myRpcProvider.verifyMessageInStarknet(messageHash, sign, accountAddress);
// result1 = result2 = true
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`verifyMessageInStarknet`](RpcProvider.md#verifymessageinstarknet)

***

### isClassDeclared()

> **isClassDeclared**(`contractClassIdentifier`, `blockIdentifier?`): `Promise`\<`boolean`\>

Defined in: [src/provider/rpc.ts:768](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L768)

Test if class is already declared

#### Parameters

##### contractClassIdentifier

[`ContractClassIdentifier`](../type-aliases/ContractClassIdentifier.md)

contract class identifier

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<`boolean`\>

true if class is declared

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`isClassDeclared`](RpcProvider.md#isclassdeclared)

***

### prepareInvocations()

> **prepareInvocations**(`invocations`): `Promise`\<[`Invocations`](../type-aliases/Invocations.md)\>

Defined in: [src/provider/rpc.ts:796](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L796)

Build bulk invocations with auto-detect declared class

#### Parameters

##### invocations

[`Invocations`](../type-aliases/Invocations.md)

array of invocations

#### Returns

`Promise`\<[`Invocations`](../type-aliases/Invocations.md)\>

Prepared invocations

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`prepareInvocations`](RpcProvider.md#prepareinvocations)

***

### getL1MessagesStatus()

#### Call Signature

> **getL1MessagesStatus**\<`V`\>(`transactionHash`): `Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/L1L2MessagesStatus.md) : [`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/L1L2MessagesStatus.md)\>

Defined in: [src/provider/rpc.ts:817](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L817)

Get L1 messages status for a transaction

##### Type Parameters

###### V

`V` *extends* `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` = `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`

##### Parameters

###### transactionHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

L1 transaction hash

##### Returns

`Promise`\<`V` *extends* [`SupportedRpcVersion0_10`](../Starknet.js-API/namespaces/constants/type-aliases/SupportedRpcVersion0_10.md) ? [`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/L1L2MessagesStatus.md) : [`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/L1L2MessagesStatus.md)\>

L1 message status

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getL1MessagesStatus`](RpcProvider.md#getl1messagesstatus)

#### Call Signature

> **getL1MessagesStatus**(`transactionHash`): `Promise`\<[`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/L1L2MessagesStatus.md) \| [`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/L1L2MessagesStatus.md)\>

Defined in: [src/provider/rpc.ts:824](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L824)

##### Parameters

###### transactionHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### Returns

`Promise`\<[`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/namespaces/RPCSPEC09/type-aliases/L1L2MessagesStatus.md) \| [`L1L2MessagesStatus`](../Starknet.js-API/namespaces/RPC/type-aliases/L1L2MessagesStatus.md)\>

##### Inherited from

[`RpcProvider`](RpcProvider.md).[`getL1MessagesStatus`](RpcProvider.md#getl1messagesstatus)

***

### getStorageProof()

> **getStorageProof**(`classHashes`, `contractAddresses`, `contractsStorageKeys`, `blockIdentifier?`): `Promise`\<[`StorageProof`](../Starknet.js-API/namespaces/RPC/type-aliases/StorageProof.md)\>

Defined in: [src/provider/rpc.ts:833](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L833)

Get Merkle paths in state tries

#### Parameters

##### classHashes

[`BigNumberish`](../type-aliases/BigNumberish.md)[]

class hashes

##### contractAddresses

[`BigNumberish`](../type-aliases/BigNumberish.md)[]

contract addresses

##### contractsStorageKeys

[`CONTRACT_STORAGE_KEYS`](../Starknet.js-API/namespaces/RPC/type-aliases/CONTRACT_STORAGE_KEYS.md)[]

storage keys

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

#### Returns

`Promise`\<[`StorageProof`](../Starknet.js-API/namespaces/RPC/type-aliases/StorageProof.md)\>

Storage proof

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getStorageProof`](RpcProvider.md#getstorageproof)

***

### getCompiledCasm()

> **getCompiledCasm**(`classHash`): `Promise`\<[`CASM_COMPILED_CONTRACT_CLASS`](../Starknet.js-API/namespaces/RPC/type-aliases/CASM_COMPILED_CONTRACT_CLASS.md)\>

Defined in: [src/provider/rpc.ts:847](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L847)

Get compiled CASM contract class

#### Parameters

##### classHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

class hash

#### Returns

`Promise`\<[`CASM_COMPILED_CONTRACT_CLASS`](../Starknet.js-API/namespaces/RPC/type-aliases/CASM_COMPILED_CONTRACT_CLASS.md)\>

Compiled CASM contract class

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getCompiledCasm`](RpcProvider.md#getcompiledcasm)

***

### getEstimateTip()

> **getEstimateTip**(`blockIdentifier?`, `options?`): `Promise`\<[`TipEstimate`](../type-aliases/TipEstimate.md)\>

Defined in: [src/provider/rpc.ts:851](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/rpc.ts#L851)

Get transaction tip estimation based on network analysis

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier to analyze from

##### options?

[`TipAnalysisOptions`](../type-aliases/TipAnalysisOptions.md) = `{}`

tip analysis options

#### Returns

`Promise`\<[`TipEstimate`](../type-aliases/TipEstimate.md)\>

Tip estimation with statistics

#### Example

```typescript
const tipEstimate = await provider.getEstimateTip('latest', {
  maxBlocks: 10,
  minTxsNecessary: 5
});
console.log('Recommended tip:', tipEstimate.recommendedTip);
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getEstimateTip`](RpcProvider.md#getestimatetip)

***

### getStarkName()

> **getStarkName**(`address`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:27](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L27)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getStarkName`](RpcProvider.md#getstarkname)

***

### getAddressFromStarkName()

> **getAddressFromStarkName**(`name`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:28](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L28)

#### Parameters

##### name

`string`

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getAddressFromStarkName`](RpcProvider.md#getaddressfromstarkname)

***

### getStarkProfile()

> **getStarkProfile**(`address`, `StarknetIdContract?`, `StarknetIdIdentityContract?`, `StarknetIdVerifierContract?`, `StarknetIdPfpContract?`, `StarknetIdPopContract?`, `StarknetIdMulticallContract?`): `Promise`\<[`StarkProfile`](../type-aliases/StarkProfile.md)\>

Defined in: [src/plugins/starknet-id/index.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L29)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### StarknetIdContract?

`string`

##### StarknetIdIdentityContract?

`string`

##### StarknetIdVerifierContract?

`string`

##### StarknetIdPfpContract?

`string`

##### StarknetIdPopContract?

`string`

##### StarknetIdMulticallContract?

`string`

#### Returns

`Promise`\<[`StarkProfile`](../type-aliases/StarkProfile.md)\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getStarkProfile`](RpcProvider.md#getstarkprofile)

***

### getBrotherName()

> **getBrotherName**(`address`, `BrotherIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/brother-id/index.ts:47](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/brother-id/index.ts#L47)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### BrotherIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBrotherName`](RpcProvider.md#getbrothername)

***

### getAddressFromBrotherName()

> **getAddressFromBrotherName**(`name`, `BrotherIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/brother-id/index.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/brother-id/index.ts#L48)

#### Parameters

##### name

`string`

##### BrotherIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getAddressFromBrotherName`](RpcProvider.md#getaddressfrombrothername)

***

### getBrotherProfile()

> **getBrotherProfile**(`address`, `BrotherIdContract?`): `Promise`\<[`BrotherProfile`](../interfaces/BrotherProfile.md)\>

Defined in: [src/plugins/brother-id/index.ts:49](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/brother-id/index.ts#L49)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### BrotherIdContract?

`string`

#### Returns

`Promise`\<[`BrotherProfile`](../interfaces/BrotherProfile.md)\>

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`getBrotherProfile`](RpcProvider.md#getbrotherprofile)

***

### fastWaitForTransaction()

> **fastWaitForTransaction**(`txHash`, `address`, `initNonce`, `options?`): `Promise`\<`boolean`\>

Defined in: [src/plugins/fast-execute/types.ts:60](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/fast-execute/types.ts#L60)

Wait for transaction confirmation with polling optimization for gaming.

This method is fast but Events and transaction reports are not yet available.
Useful for gaming activity and rapid-fire transaction scenarios.

Only available on RPC 0.9 and onwards.

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

Transaction hash to monitor

##### address

`string`

Address of the account (used to track nonce changes)

##### initNonce

[`BigNumberish`](../type-aliases/BigNumberish.md)

Initial nonce of the account (before the transaction)

##### options?

[`FastWaitForTransactionOptions`](../type-aliases/FastWaitForTransactionOptions.md)

Polling configuration
       options. `retries` is the number of times to retry (default: 50), `retryInterval` is the time in ms
       between retries (default: 500).

#### Returns

`Promise`\<`boolean`\>

Returns true if the next transaction is possible (nonce increment detected),
         false if the timeout has been reached, or throws an error in case of provider communication failure
         or transaction reversion.

#### Example

```typescript
const isReady = await provider.fastWaitForTransaction(
  '0x123abc...',
  '0x456def...',
  10,
  { retries: 30, retryInterval: 500 }
);

if (isReady) {
  // Next transaction can be sent
}
```

#### Inherited from

[`RpcProvider`](RpcProvider.md).[`fastWaitForTransaction`](RpcProvider.md#fastwaitfortransaction)

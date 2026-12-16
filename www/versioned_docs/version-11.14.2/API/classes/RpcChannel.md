# Class: RpcChannel

Defined in: [src/channel/rpc\_0\_10\_5.ts:4](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_5.ts#L4)

## Extends

- [`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md)

## Constructors

### Constructor

> **new RpcChannel**(`optionsOrProvider?`): `RpcChannel`

Defined in: [src/channel/rpc\_0\_10\_2.ts:91](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L91)

#### Parameters

##### optionsOrProvider?

[`RpcProviderOptions`](../type-aliases/RpcProviderOptions.md)

#### Returns

`RpcChannel`

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`constructor`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#constructor)

## Properties

### id

> `readonly` **id**: `"RPC0.10.5"` = `'RPC0.10.5'`

Defined in: [src/channel/rpc\_0\_10\_5.ts:5](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_5.ts#L5)

#### Overrides

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`id`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#id)

***

### channelSpecVersion

> `readonly` **channelSpecVersion**: `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` = `SupportedRpcVersion.v0_10_5`

Defined in: [src/channel/rpc\_0\_10\_5.ts:7](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_5.ts#L7)

RPC specification version this Channel class implements

#### Overrides

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`channelSpecVersion`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#channelspecversion)

***

### nodeUrl

> **nodeUrl**: `string`

Defined in: [src/channel/rpc\_0\_10\_2.ts:63](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L63)

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`nodeUrl`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#nodeurl)

***

### headers

> **headers**: `object`

Defined in: [src/channel/rpc\_0\_10\_2.ts:65](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L65)

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`headers`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#headers)

***

### requestId

> **requestId**: `number`

Defined in: [src/channel/rpc\_0\_10\_2.ts:67](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L67)

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`requestId`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#requestid)

***

### blockIdentifier

> `readonly` **blockIdentifier**: [`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

Defined in: [src/channel/rpc\_0\_10\_2.ts:69](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L69)

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`blockIdentifier`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#blockidentifier)

***

### retries

> `readonly` **retries**: `number`

Defined in: [src/channel/rpc\_0\_10\_2.ts:71](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L71)

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`retries`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#retries)

***

### waitMode

> `readonly` **waitMode**: `boolean`

Defined in: [src/channel/rpc\_0\_10\_2.ts:73](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L73)

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`waitMode`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#waitmode)

## Methods

### readSpecVersion()

> **readSpecVersion**(): `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` \| `undefined`

Defined in: [src/channel/rpc\_0\_10\_2.ts:151](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L151)

#### Returns

`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"` \| `undefined`

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`readSpecVersion`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#readspecversion)

***

### setChainId()

> **setChainId**(`chainId`): `void`

Defined in: [src/channel/rpc\_0\_10\_2.ts:159](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L159)

#### Parameters

##### chainId

`"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`

#### Returns

`void`

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`setChainId`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#setchainid)

***

### fetch()

> **fetch**(`method`, `params?`, `id?`): `Promise`\<`Response`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:169](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L169)

Escape hatch: POSTs a single JSON-RPC call and hands back the raw HTTP response.

No longer on the `fetchEndpoint` path — that one goes through the transport — but kept
because it is public API and `RpcProvider.fetch()` is built on it.

#### Parameters

##### method

`string`

##### params?

`object`

##### id?

`string` \| `number` = `0`

#### Returns

`Promise`\<`Response`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`fetch`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#fetch)

***

### getChainId()

> **getChainId**(): `Promise`\<`"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:232](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L232)

#### Returns

`Promise`\<`"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getChainId`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getchainid)

***

### getSpecVersion()

> **getSpecVersion**(): `Promise`\<`string`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:241](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L241)

fetch rpc node specVersion

#### Returns

`Promise`\<`string`\>

#### Example

```ts
this.specVersion = "0.9.0"
```

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getSpecVersion`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getspecversion)

***

### setUpSpecVersion()

> **setUpSpecVersion**(): `Promise`\<`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:249](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L249)

fetch if undefined else just return this.specVersion

#### Returns

`Promise`\<`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`\>

#### Example

```ts
this.specVersion = "0.9.0"
```

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`setUpSpecVersion`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#setupspecversion)

***

### getMessagesStatus()

> **getMessagesStatus**(`txHash`): `Promise`\<`L1L2MessagesStatus`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:278](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L278)

Given an l1 tx hash, returns the associated l1_handler tx hashes and statuses for all L1 -> L2 messages sent by the l1 transaction, ordered by the l1 tx sending order

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`Promise`\<`L1L2MessagesStatus`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getMessagesStatus`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getmessagesstatus)

***

### getStorageProof()

> **getStorageProof**(`classHashes?`, `contractAddresses?`, `contractsStorageKeys?`, `blockIdentifier?`): `Promise`\<`StorageProof`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:286](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L286)

#### Parameters

##### classHashes?

[`BigNumberish`](../type-aliases/BigNumberish.md)[] = `[]`

##### contractAddresses?

[`BigNumberish`](../type-aliases/BigNumberish.md)[] = `[]`

##### contractsStorageKeys?

`CONTRACT_STORAGE_KEYS`[] = `[]`

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`StorageProof`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getStorageProof`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getstorageproof)

***

### getCompiledCasm()

> **getCompiledCasm**(`classHash`): `Promise`\<`CASM_COMPILED_CONTRACT_CLASS`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:310](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L310)

#### Parameters

##### classHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`Promise`\<`CASM_COMPILED_CONTRACT_CLASS`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getCompiledCasm`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getcompiledcasm)

***

### getNonceForAddress()

> **getNonceForAddress**(`contractAddress`, `blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:318](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L318)

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getNonceForAddress`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getnonceforaddress)

***

### getStarknetVersion()

> **getStarknetVersion**(`blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:334](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L334)

Helper method to get the starknet version from the block, default latest block

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`string`\>

Starknet version

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getStarknetVersion`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getstarknetversion)

***

### getBlockLatestAccepted()

> **getBlockLatestAccepted**(): `Promise`\<`BlockHashAndNumber`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:342](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L342)

Get the most recent accepted block hash and number

#### Returns

`Promise`\<`BlockHashAndNumber`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockLatestAccepted`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblocklatestaccepted)

***

### getBlockNumber()

> **getBlockNumber**(): `Promise`\<`number`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:351](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L351)

Get the most recent accepted block number
redundant use getBlockLatestAccepted();

#### Returns

`Promise`\<`number`\>

Number of the latest block

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockNumber`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblocknumber)

***

### getBlockWithTxHashes()

> **getBlockWithTxHashes**(`blockIdentifier?`): `Promise`\<`OnlyFirst`\<`BLOCK_WITH_TX_HASHES`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TX_HASHES` & `PRE_CONFIRMED_BLOCK_HEADER`\> \| `OnlyFirst`\<`PRE_CONFIRMED_BLOCK_WITH_TX_HASHES`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TX_HASHES` & `PRE_CONFIRMED_BLOCK_HEADER`\>\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:355](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L355)

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`OnlyFirst`\<`BLOCK_WITH_TX_HASHES`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TX_HASHES` & `PRE_CONFIRMED_BLOCK_HEADER`\> \| `OnlyFirst`\<`PRE_CONFIRMED_BLOCK_WITH_TX_HASHES`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TX_HASHES` & `PRE_CONFIRMED_BLOCK_HEADER`\>\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockWithTxHashes`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblockwithtxhashes)

***

### getBlockWithTxs()

> **getBlockWithTxs**(`blockIdentifier?`, `options?`): `Promise`\<`OnlyFirst`\<`BLOCK_WITH_TXS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TXS` & `PRE_CONFIRMED_BLOCK_HEADER`\> \| `OnlyFirst`\<`PRE_CONFIRMED_BLOCK_WITH_TXS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TXS` & `PRE_CONFIRMED_BLOCK_HEADER`\>\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:366](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L366)

Get block information with full transactions

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

block identifier

##### options?

optional flags
 - includeProofFacts - include proof facts in the response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<`OnlyFirst`\<`BLOCK_WITH_TXS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TXS` & `PRE_CONFIRMED_BLOCK_HEADER`\> \| `OnlyFirst`\<`PRE_CONFIRMED_BLOCK_WITH_TXS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_TXS` & `PRE_CONFIRMED_BLOCK_HEADER`\>\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockWithTxs`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblockwithtxs)

***

### getBlockWithReceipts()

> **getBlockWithReceipts**(`blockIdentifier?`, `options?`): `Promise`\<`OnlyFirst`\<`BLOCK_WITH_RECEIPTS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_RECEIPTS` & `PRE_CONFIRMED_BLOCK_HEADER`\> \| `OnlyFirst`\<`PRE_CONFIRMED_BLOCK_WITH_RECEIPTS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_RECEIPTS` & `PRE_CONFIRMED_BLOCK_HEADER`\>\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:386](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L386)

Get block information with transaction receipts

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

block identifier

##### options?

optional flags
 - includeProofFacts - include proof facts in the response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<`OnlyFirst`\<`BLOCK_WITH_RECEIPTS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_RECEIPTS` & `PRE_CONFIRMED_BLOCK_HEADER`\> \| `OnlyFirst`\<`PRE_CONFIRMED_BLOCK_WITH_RECEIPTS`, `object` & `BLOCK_HEADER` & `BLOCK_BODY_WITH_RECEIPTS` & `PRE_CONFIRMED_BLOCK_HEADER`\>\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockWithReceipts`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblockwithreceipts)

***

### getBlockStateUpdate()

> **getBlockStateUpdate**(`blockIdentifier?`, `contractAddresses?`): `Promise`\<`OnlyFirst`\<`STATE_UPDATE`, `STATE_UPDATE` & `PRE_CONFIRMED_STATE_UPDATE`\> \| `OnlyFirst`\<`PRE_CONFIRMED_STATE_UPDATE`, `STATE_UPDATE` & `PRE_CONFIRMED_STATE_UPDATE`\>\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:400](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L400)

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

##### contractAddresses?

[`BigNumberish`](../type-aliases/BigNumberish.md)[]

#### Returns

`Promise`\<`OnlyFirst`\<`STATE_UPDATE`, `STATE_UPDATE` & `PRE_CONFIRMED_STATE_UPDATE`\> \| `OnlyFirst`\<`PRE_CONFIRMED_STATE_UPDATE`, `STATE_UPDATE` & `PRE_CONFIRMED_STATE_UPDATE`\>\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockStateUpdate`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblockstateupdate)

***

### getBlockTransactionsTraces()

> **getBlockTransactionsTraces**(`blockIdentifier?`, `options?`): `Promise`\<`BlockTransactionsTraces`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:419](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L419)

Get transaction traces for all transactions in a block

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

block identifier

##### options?

optional flags
 - returnInitialReads - include initial storage reads in traces (RPC 0.10.1+)

###### returnInitialReads?

`boolean`

#### Returns

`Promise`\<`BlockTransactionsTraces`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockTransactionsTraces`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblocktransactionstraces)

***

### getBlockTransactionCount()

> **getBlockTransactionCount**(`blockIdentifier?`): `Promise`\<`number`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:438](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L438)

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`number`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getBlockTransactionCount`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getblocktransactioncount)

***

### getTransactionByHash()

> **getTransactionByHash**(`txHash`, `options?`): `Promise`\<`TXN_WITH_HASH`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:449](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L449)

Get transaction by hash

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

transaction hash

##### options?

optional flags
 - includeProofFacts - include proof facts in the response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<`TXN_WITH_HASH`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getTransactionByHash`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#gettransactionbyhash)

***

### getTransactionByBlockIdAndIndex()

> **getTransactionByBlockIdAndIndex**(`blockIdentifier`, `index`, `options?`): `Promise`\<`TXN_WITH_HASH`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:467](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L467)

Get transaction by block identifier and index

#### Parameters

##### blockIdentifier

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

block identifier

##### index

`number`

transaction index in the block

##### options?

optional flags
 - includeProofFacts - include proof facts in the response (RPC 0.10.1+)

###### includeProofFacts?

`boolean`

#### Returns

`Promise`\<`TXN_WITH_HASH`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getTransactionByBlockIdAndIndex`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#gettransactionbyblockidandindex)

***

### getTransactionReceipt()

> **getTransactionReceipt**(`txHash`): `Promise`\<`TXN_RECEIPT_WITH_BLOCK_INFO`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:483](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L483)

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`Promise`\<`TXN_RECEIPT_WITH_BLOCK_INFO`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getTransactionReceipt`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#gettransactionreceipt)

***

### getTransactionTrace()

> **getTransactionTrace**(`txHash`): `Promise`\<`TRANSACTION_TRACE`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:488](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L488)

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`Promise`\<`TRANSACTION_TRACE`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getTransactionTrace`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#gettransactiontrace)

***

### getTransactionStatus()

> **getTransactionStatus**(`transactionHash`): `Promise`\<`TXN_STATUS_RESULT`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:496](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L496)

Get the status of a transaction

#### Parameters

##### transactionHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

#### Returns

`Promise`\<`TXN_STATUS_RESULT`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getTransactionStatus`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#gettransactionstatus)

***

### simulateTransaction()

> **simulateTransaction**(`invocations`, `simulateTransactionOptions?`): `Promise`\<`SimulateTransactionResponse`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:509](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L509)

#### Parameters

##### invocations

[`AccountInvocations`](../type-aliases/AccountInvocations.md)

AccountInvocations

##### simulateTransactionOptions?

[`getSimulateTransactionOptions`](../type-aliases/getSimulateTransactionOptions.md) = `{}`

blockIdentifier and flags to skip validation and fee charge<br/>
- blockIdentifier<br/>
- skipValidate (default true)<br/>
- skipFeeCharge (default true)<br/>
- returnInitialReads (default false) - include initial storage reads in trace (RPC 0.10.1+)<br/>

#### Returns

`Promise`\<`SimulateTransactionResponse`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`simulateTransaction`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#simulatetransaction)

***

### waitForTransaction()

> **waitForTransaction**(`txHash`, `options?`): `Promise`\<`TXN_RECEIPT`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:536](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L536)

#### Parameters

##### txHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### options?

[`waitForTransactionOptions`](../type-aliases/waitForTransactionOptions.md)

#### Returns

`Promise`\<`TXN_RECEIPT`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`waitForTransaction`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#waitfortransaction)

***

### getStorageAt()

> **getStorageAt**(`contractAddress`, `key`, `blockIdentifier?`, `responseFlags?`): `Promise`\<`string` \| `STORAGE_RESULT`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:631](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L631)

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### key

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

##### responseFlags?

`"INCLUDE_LAST_UPDATE_BLOCK"`[]

#### Returns

`Promise`\<`string` \| `STORAGE_RESULT`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getStorageAt`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getstorageat)

***

### getClassHashAt()

> **getClassHashAt**(`contractAddress`, `blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:648](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L648)

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getClassHashAt`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getclasshashat)

***

### getClass()

> **getClass**(`classHash`, `blockIdentifier?`): `Promise`\<`OnlyFirst`\<`CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\> \| `OnlyFirst`\<`DEPRECATED_CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\>\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:660](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L660)

#### Parameters

##### classHash

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`OnlyFirst`\<`CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\> \| `OnlyFirst`\<`DEPRECATED_CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\>\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getClass`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getclass)

***

### getClassAt()

> **getClassAt**(`contractAddress`, `blockIdentifier?`): `Promise`\<`OnlyFirst`\<`CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\> \| `OnlyFirst`\<`DEPRECATED_CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\>\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:672](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L672)

#### Parameters

##### contractAddress

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`OnlyFirst`\<`CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\> \| `OnlyFirst`\<`DEPRECATED_CONTRACT_CLASS`, `CONTRACT_CLASS` & `DEPRECATED_CONTRACT_CLASS`\>\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getClassAt`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getclassat)

***

### getEstimateFee()

> **getEstimateFee**(`invocations`, `options?`): `Promise`\<`FEE_ESTIMATE`[]\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:684](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L684)

#### Parameters

##### invocations

[`AccountInvocations`](../type-aliases/AccountInvocations.md)

##### options?

[`getEstimateFeeBulkOptions`](../type-aliases/getEstimateFeeBulkOptions.md) = `{}`

#### Returns

`Promise`\<`FEE_ESTIMATE`[]\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getEstimateFee`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getestimatefee)

***

### invoke()

> **invoke**(`functionInvocation`, `details`): `Promise`\<`InvokedTransaction`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:706](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L706)

#### Parameters

##### functionInvocation

[`Invocation`](../type-aliases/Invocation.md)

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

#### Returns

`Promise`\<`InvokedTransaction`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`invoke`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#invoke)

***

### invokeSignedTx()

> **invokeSignedTx**(`transaction`): `Promise`\<`InvokedTransaction`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:723](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L723)

#### Parameters

##### transaction

`INVOKE_TXN_V3`

#### Returns

`Promise`\<`InvokedTransaction`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`invokeSignedTx`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#invokesignedtx)

***

### declare()

> **declare**(`declareTransaction`, `details`): `Promise`\<`TXN_RECEIPT` \| `DeclaredTransaction`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:730](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L730)

#### Parameters

##### declareTransaction

[`DeclareContractTransaction`](../type-aliases/DeclareContractTransaction.md)

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

#### Returns

`Promise`\<`TXN_RECEIPT` \| `DeclaredTransaction`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`declare`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#declare)

***

### deployAccount()

> **deployAccount**(`deployAccountTransaction`, `details`): `Promise`\<`DeployedAccountTransaction` \| `TXN_RECEIPT`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:750](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L750)

#### Parameters

##### deployAccountTransaction

[`DeployAccountContractTransaction`](../type-aliases/DeployAccountContractTransaction.md)

##### details

[`InvocationsDetailsWithNonce`](../type-aliases/InvocationsDetailsWithNonce.md)

#### Returns

`Promise`\<`DeployedAccountTransaction` \| `TXN_RECEIPT`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`deployAccount`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#deployaccount)

***

### callContract()

> **callContract**(`call`, `blockIdentifier?`): `Promise`\<`string`[]\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:770](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L770)

#### Parameters

##### call

[`Call`](../type-aliases/Call.md)

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`string`[]\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`callContract`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#callcontract)

***

### estimateMessageFee()

> **estimateMessageFee**(`message`, `blockIdentifier?`): `Promise`\<`MESSAGE_FEE_ESTIMATE`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:786](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L786)

NEW: Estimate the fee for a message from L1

#### Parameters

##### message

`MSG_FROM_L1`

Message From L1

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md) = `...`

#### Returns

`Promise`\<`MESSAGE_FEE_ESTIMATE`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`estimateMessageFee`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#estimatemessagefee)

***

### getSyncingStats()

> **getSyncingStats**(): `Promise`\<`Syncing`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:809](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L809)

Returns an object about the sync status, or false if the node is not synching

#### Returns

`Promise`\<`Syncing`\>

Object with the stats data

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getSyncingStats`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getsyncingstats)

***

### getEvents()

> **getEvents**(`eventFilter`): `Promise`\<`EVENTS_CHUNK`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:817](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L817)

Returns all events matching the given filter

#### Parameters

##### eventFilter

`EventFilter`

#### Returns

`Promise`\<`EVENTS_CHUNK`\>

events and the pagination of the events

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`getEvents`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#getevents)

***

### buildTransaction()

> **buildTransaction**\<`T`\>(`invocation`, `versionType?`): `Promise`\<`T` *extends* `object` ? `BROADCASTED_INVOKE_TXN` : `T` *extends* `object` ? `BROADCASTED_DECLARE_TXN_V3` : `T` *extends* `object` ? `DEPLOY_ACCOUNT_TXN_V3` : `never`\>

Defined in: [src/channel/rpc\_0\_10\_2.ts:822](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/rpc_0_10_2.ts#L822)

#### Type Parameters

##### T

`T` *extends* [`AccountInvocationItem`](../type-aliases/AccountInvocationItem.md)

#### Parameters

##### invocation

`T`

##### versionType?

`"fee"` \| `"transaction"`

#### Returns

`Promise`\<`T` *extends* `object` ? `BROADCASTED_INVOKE_TXN` : `T` *extends* `object` ? `BROADCASTED_DECLARE_TXN_V3` : `T` *extends* `object` ? `DEPLOY_ACCOUNT_TXN_V3` : `never`\>

#### Inherited from

[`RpcChannel`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md).[`buildTransaction`](../Starknet.js-API/namespaces/RPC0104/classes/RpcChannel.md#buildtransaction)

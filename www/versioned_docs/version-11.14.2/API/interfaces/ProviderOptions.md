# Interface: ProviderOptions

Defined in: [src/provider/types/configuration.type.ts:7](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L7)

## Extends

- [`RpcProviderOptions`](../type-aliases/RpcProviderOptions.md)

## Properties

### nodeUrl?

> `optional` **nodeUrl?**: `string`

Defined in: [src/provider/types/configuration.type.ts:10](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L10)

#### Inherited from

`RpcProviderOptions.nodeUrl`

***

### retries?

> `optional` **retries?**: `number`

Defined in: [src/provider/types/configuration.type.ts:14](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L14)

Define the number of retries for waitForTransaction

#### Inherited from

`RpcProviderOptions.retries`

***

### transactionRetryIntervalFallback?

> `optional` **transactionRetryIntervalFallback?**: `number`

Defined in: [src/provider/types/configuration.type.ts:18](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L18)

Define the time interval between retries in milliseconds

#### Inherited from

`RpcProviderOptions.transactionRetryIntervalFallback`

***

### headers?

> `optional` **headers?**: `object`

Defined in: [src/provider/types/configuration.type.ts:22](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L22)

Define the headers

#### Inherited from

`RpcProviderOptions.headers`

***

### blockIdentifier?

> `optional` **blockIdentifier?**: [`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

Defined in: [src/provider/types/configuration.type.ts:23](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L23)

#### Inherited from

`RpcProviderOptions.blockIdentifier`

***

### chainId?

> `optional` **chainId?**: `"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`

Defined in: [src/provider/types/configuration.type.ts:24](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L24)

#### Inherited from

`RpcProviderOptions.chainId`

***

### specVersion?

> `optional` **specVersion?**: `"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`

Defined in: [src/provider/types/configuration.type.ts:25](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L25)

#### Inherited from

`RpcProviderOptions.specVersion`

***

### waitMode?

> `optional` **waitMode?**: `boolean`

Defined in: [src/provider/types/configuration.type.ts:26](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L26)

#### Inherited from

`RpcProviderOptions.waitMode`

***

### baseFetch?

> `optional` **baseFetch?**: (`input`, `init?`) => `Promise`\<`Response`\>

Defined in: [src/provider/types/configuration.type.ts:27](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L27)

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

#### Parameters

##### input

`RequestInfo` \| `URL`

##### init?

`RequestInit`

#### Returns

`Promise`\<`Response`\>

#### Inherited from

`RpcProviderOptions.baseFetch`

***

### transport?

> `optional` **transport?**: [`RpcTransport`](RpcTransport.md)

Defined in: [src/provider/types/configuration.type.ts:32](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L32)

Carries JSON-RPC envelopes to the node. Defaults to an `HttpTransport` built from `nodeUrl`,
`headers` and `baseFetch`, so leaving it unset keeps the historical behaviour.

#### Inherited from

`RpcProviderOptions.transport`

***

### resourceBoundsOverhead?

> `optional` **resourceBoundsOverhead?**: `false` \| [`ResourceBoundsOverhead`](../type-aliases/ResourceBoundsOverhead.md)

Defined in: [src/provider/types/configuration.type.ts:33](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L33)

#### Inherited from

`RpcProviderOptions.resourceBoundsOverhead`

***

### batch?

> `optional` **batch?**: `number` \| `false`

Defined in: [src/provider/types/configuration.type.ts:34](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/configuration.type.ts#L34)

#### Inherited from

`RpcProviderOptions.batch`

***

### plugins?

> `optional` **plugins?**: `false` \| [`StarknetPlugin`](StarknetPlugin.md)\<`any`, `any`\>[]

Defined in: [src/plugins/types.ts:106](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/types.ts#L106)

Plugins to install.
- `undefined` (default): install defaultPlugins (starknetId, brotherId, fastExecute, paymaster)
- explicit array: install exactly these plugins
- `false`: no plugins

On an Account, the `paymaster` option always installs the paymaster plugin, even with `false`
or with a list without it.

#### Inherited from

`RpcProviderOptions.plugins`

# Interface: PluginConfig

Defined in: [src/plugins/types.ts:96](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/types.ts#L96)

## Properties

### plugins?

> `optional` **plugins?**: `false` \| [`StarknetPlugin`](StarknetPlugin.md)\<`any`, `any`\>[]

Defined in: [src/plugins/types.ts:106](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/types.ts#L106)

Plugins to install.
- `undefined` (default): install defaultPlugins (starknetId, brotherId, fastExecute, paymaster)
- explicit array: install exactly these plugins
- `false`: no plugins

On an Account, the `paymaster` option always installs the paymaster plugin, even with `false`
or with a list without it.

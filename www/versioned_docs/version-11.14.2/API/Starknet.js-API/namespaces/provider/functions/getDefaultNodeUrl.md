# Function: getDefaultNodeUrl()

> **getDefaultNodeUrl**(`networkName?`, `rpcVersion?`): `string`

Defined in: [src/utils/provider.ts:138](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L138)

Return randomly select available public node

## Parameters

### networkName?

`"SN_MAIN"` \| `"SN_SEPOLIA"`

NetworkName

### rpcVersion?

`"0.9.0"` \| `"0.10.0"` \| `"0.10.2"` \| `"0.10.3"` \| `"0.10.4"` \| `"0.10.5"`

## Returns

`string`

default node url

## Example

```typescript
const result= provider.getDefaultNodeUrl(constants.NetworkName.SN_MAIN);
// console : "Using default public node url, please provide nodeUrl in provider options!"
// result = "https://api.zan.top/public/starknet-mainnet/rpc/v0_10"
```

# ~~Function: watchAsset()~~

> **watchAsset**(`swo`, `asset`): `Promise`\<`boolean`\>

Defined in: [src/wallet/connect.ts:58](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L58)

Request adding ERC20 Token to Wallet List

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

### asset

[`WatchAssetParameters`](../../RPC/interfaces/WatchAssetParameters.md)

WatchAssetParameters

## Returns

`Promise`\<`boolean`\>

boolean

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.watchAsset](../../walletV6/functions/watchAsset.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

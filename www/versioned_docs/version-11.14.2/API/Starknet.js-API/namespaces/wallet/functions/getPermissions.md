# ~~Function: getPermissions()~~

> **getPermissions**(`swo`): `Promise`\<`"accounts"`[]\>

Defined in: [src/wallet/connect.ts:46](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L46)

Request Permission for wallet account

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

## Returns

`Promise`\<`"accounts"`[]\>

allowed accounts addresses

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.getPermissions](../../walletV6/functions/getPermissions.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

# ~~Function: requestAccounts()~~

> **requestAccounts**(`swo`, `silent_mode?`): `Promise`\<`string`[]\>

Defined in: [src/wallet/connect.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L29)

Request Permission for wallet account, return addresses that are allowed by user

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

### silent\_mode?

`boolean` = `false`

false: request user interaction allowance. true: return only pre-allowed

## Returns

`Promise`\<`string`[]\>

allowed accounts addresses

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.requestAccounts](../../walletV6/functions/requestAccounts.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

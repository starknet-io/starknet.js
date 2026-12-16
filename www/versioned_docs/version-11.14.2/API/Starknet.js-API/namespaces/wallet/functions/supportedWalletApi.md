# ~~Function: supportedWalletApi()~~

> **supportedWalletApi**(`swo`): `Promise`\<[`API_VERSION`](../../RPC/type-aliases/API_VERSION.md)[]\>

Defined in: [src/wallet/connect.ts:178](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L178)

Get the list of supported wallet API versions.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

## Returns

`Promise`\<[`API_VERSION`](../../RPC/type-aliases/API_VERSION.md)[]\>

An array of supported wallet API version strings.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.supportedWalletApi](../../walletV6/functions/supportedWalletApi.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

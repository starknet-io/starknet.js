# ~~Function: requestChainId()~~

> **requestChainId**(`swo`): `Promise`\<`string`\>

Defined in: [src/wallet/connect.ts:102](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L102)

Request the current chain ID from the wallet.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

## Returns

`Promise`\<`string`\>

The current Starknet chain ID.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.requestChainId](../../walletV6/functions/requestChainId.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

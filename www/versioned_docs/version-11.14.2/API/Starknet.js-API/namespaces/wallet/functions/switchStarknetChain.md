# ~~Function: switchStarknetChain()~~

> **switchStarknetChain**(`swo`, `chainId`): `Promise`\<`boolean`\>

Defined in: [src/wallet/connect.ts:88](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L88)

Request Wallet Network change

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

### chainId

`string`

StarknetChainId

## Returns

`Promise`\<`boolean`\>

boolean

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.switchStarknetChain](../../walletV6/functions/switchStarknetChain.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

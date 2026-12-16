# ~~Function: addStarknetChain()~~

> **addStarknetChain**(`swo`, `chain`): `Promise`\<`boolean`\>

Defined in: [src/wallet/connect.ts:73](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L73)

Request adding custom Starknet chain

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

### chain

[`AddStarknetChainParameters`](../../RPC/interfaces/AddStarknetChainParameters.md)

AddStarknetChainParameters

## Returns

`Promise`\<`boolean`\>

boolean

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.addStarknetChain](../../walletV6/functions/addStarknetChain.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

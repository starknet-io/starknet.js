# ~~Function: addInvokeTransaction()~~

> **addInvokeTransaction**(`swo`, `params`): `Promise`\<[`AddInvokeTransactionResult`](../../RPC/interfaces/AddInvokeTransactionResult.md)\>

Defined in: [src/wallet/connect.ts:125](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L125)

Add an invoke transaction to the wallet.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

### params

[`AddInvokeTransactionParameters`](../../RPC/interfaces/AddInvokeTransactionParameters.md)

The parameters required for the invoke transaction.

## Returns

`Promise`\<[`AddInvokeTransactionResult`](../../RPC/interfaces/AddInvokeTransactionResult.md)\>

The result of adding the invoke transaction.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.addInvokeTransaction](../../walletV6/functions/addInvokeTransaction.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

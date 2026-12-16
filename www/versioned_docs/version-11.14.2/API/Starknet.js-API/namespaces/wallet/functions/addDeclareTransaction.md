# ~~Function: addDeclareTransaction()~~

> **addDeclareTransaction**(`swo`, `params`): `Promise`\<[`AddDeclareTransactionResult`](../../RPC/interfaces/AddDeclareTransactionResult.md)\>

Defined in: [src/wallet/connect.ts:140](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L140)

Add a declare transaction to the wallet.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

### params

[`AddDeclareTransactionParameters`](../../RPC/interfaces/AddDeclareTransactionParameters.md)

The parameters required for the declare transaction.

## Returns

`Promise`\<[`AddDeclareTransactionResult`](../../RPC/interfaces/AddDeclareTransactionResult.md)\>

The result of adding the declare transaction.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.addDeclareTransaction](../../walletV6/functions/addDeclareTransaction.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

# ~~Function: signMessage()~~

> **signMessage**(`swo`, `typedData`): `Promise`\<[`SIGNATURE`](../../RPC/type-aliases/SIGNATURE.md)\>

Defined in: [src/wallet/connect.ts:156](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L156)

Sign typed data using the wallet.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

the starknet (wallet) window object to request the signature.

### typedData

[`TypedData`](../../RPC/interfaces/TypedData.md)

The typed data to sign.

## Returns

`Promise`\<[`SIGNATURE`](../../RPC/type-aliases/SIGNATURE.md)\>

An array of signatures as strings.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.signMessage](../../walletV6/functions/signMessage.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

# ~~Function: onNetworkChanged()~~

> **onNetworkChanged**(`swo`, `callback`): `void`

Defined in: [src/wallet/connect.ts:211](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L211)

Register a callback function to be called when the network is changed.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

The StarknetWindowObject instance.

### callback

[`NetworkChangeEventHandler`](../../RPC/type-aliases/NetworkChangeEventHandler.md)

The callback function to be called when the network is changed.

## Returns

`void`

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.subscribeWalletEvent](../../walletV6/functions/subscribeWalletEvent.md) (get-starknet v6) instead. Its callback is called for a
change of account and for a change of network. The `wallet` namespace will be removed in v12.

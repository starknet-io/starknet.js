# ~~Function: onAccountChange()~~

> **onAccountChange**(`swo`, `callback`): `void`

Defined in: [src/wallet/connect.ts:194](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L194)

Attaches an event handler function to the "accountsChanged" event of a StarknetWindowObject.
When the accounts are changed, the specified callback function will be called.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

The StarknetWindowObject to attach the event handler to.

### callback

[`AccountChangeEventHandler`](../../RPC/type-aliases/AccountChangeEventHandler.md)

The function to be called when the accounts are changed.
                                             It will receive the changed accounts as a parameter.

## Returns

`void`

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.subscribeWalletEvent](../../walletV6/functions/subscribeWalletEvent.md) (get-starknet v6) instead. Its callback is called for a
change of account and for a change of network. The `wallet` namespace will be removed in v12.

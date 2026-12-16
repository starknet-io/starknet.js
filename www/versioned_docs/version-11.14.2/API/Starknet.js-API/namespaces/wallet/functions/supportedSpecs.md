# ~~Function: supportedSpecs()~~

> **supportedSpecs**(`swo`): `Promise`\<[`SpecVersion`](../../RPC/type-aliases/SpecVersion.md)[]\>

Defined in: [src/wallet/connect.ts:167](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L167)

Get the list of supported specifications.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

## Returns

`Promise`\<[`SpecVersion`](../../RPC/type-aliases/SpecVersion.md)[]\>

An array of supported specification strings.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.supportedSpecs](../../walletV6/functions/supportedSpecs.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

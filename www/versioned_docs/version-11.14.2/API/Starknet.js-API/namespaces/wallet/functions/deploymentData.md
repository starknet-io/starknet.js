# ~~Function: deploymentData()~~

> **deploymentData**(`swo`): `Promise`\<[`AccountDeploymentData`](../../RPC/interfaces/AccountDeploymentData.md)\>

Defined in: [src/wallet/connect.ts:113](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/connect.ts#L113)

Get deployment data for a contract.

## Parameters

### swo

[`StarknetWindowObject`](../../RPC/interfaces/StarknetWindowObject.md)

## Returns

`Promise`\<[`AccountDeploymentData`](../../RPC/interfaces/AccountDeploymentData.md)\>

The deployment data result.

## Deprecated

This function works only with get-starknet v4. Use
[walletV6.deploymentData](../../walletV6/functions/deploymentData.md) (get-starknet v6) instead. The `wallet` namespace will be
removed in v12.

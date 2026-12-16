# Function: toFeeVersion()

> **toFeeVersion**(`providedVersion?`): [`ETransactionVersion`](../../RPC/namespaces/RPCSPEC09/type-aliases/ETransactionVersion.md) \| `undefined`

Defined in: [src/utils/stark/index.ts:506](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/stark/index.ts#L506)

Convert Transaction version to Fee version or throw an error

## Parameters

### providedVersion?

[`BigNumberish`](../../../../type-aliases/BigNumberish.md)

number representing the transaction version

## Returns

[`ETransactionVersion`](../../RPC/namespaces/RPCSPEC09/type-aliases/ETransactionVersion.md) \| `undefined`

the fee estimation version corresponding to the transaction version provided

## Throws

if the transaction version is unknown

## Example

```typescript
const result = stark.toFeeVersion(3);
// result = "0x100000000000000000000000000000003"
```

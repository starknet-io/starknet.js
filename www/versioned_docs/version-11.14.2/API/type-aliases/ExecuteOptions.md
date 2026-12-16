# Type Alias: ExecuteOptions

> **ExecuteOptions** = `Pick`\<[`CommonContractOptions`](CommonContractOptions.md), `"parseRequest"`\> & `object` & `Partial`\<[`UniversalDetails`](../interfaces/UniversalDetails.md)\>

Defined in: [src/contract/types/index.type.ts:84](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/contract/types/index.type.ts#L84)

## Type Declaration

### signature?

> `optional` **signature?**: [`Signature`](Signature.md)

Used when invoking with only provider

### salt?

> `optional` **salt?**: `string`

Deployer contract salt

### paymasterDetails?

> `optional` **paymasterDetails?**: [`PaymasterDetails`](../interfaces/PaymasterDetails.md)

### maxFeeInGasToken?

> `optional` **maxFeeInGasToken?**: [`BigNumberish`](BigNumberish.md)

### waitForTransaction?

> `optional` **waitForTransaction?**: `boolean`

Wait for transaction to be included in a block

#### Default

```ts
false
```

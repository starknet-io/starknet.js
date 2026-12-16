# Type Alias: SuccessfulTransactionReceiptResponseHelper

> **SuccessfulTransactionReceiptResponseHelper** = [`SuccessfulTransactionReceiptResponse`](SuccessfulTransactionReceiptResponse.md) & `object`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L29)

## Type Declaration

### statusReceipt

> `readonly` **statusReceipt**: `"SUCCEEDED"`

### value

> `readonly` **value**: [`SuccessfulTransactionReceiptResponse`](SuccessfulTransactionReceiptResponse.md)

### match()

> **match**(`callbacks`): `void`

#### Parameters

##### callbacks

[`TransactionReceiptCallbacks`](TransactionReceiptCallbacks.md)

#### Returns

`void`

### isSuccess()

> **isSuccess**(): `this is SuccessfulTransactionReceiptResponseHelper`

#### Returns

`this is SuccessfulTransactionReceiptResponseHelper`

### isReverted()

> **isReverted**(): `this is RevertedTransactionReceiptResponseHelper`

#### Returns

`this is RevertedTransactionReceiptResponseHelper`

### isError()

> **isError**(): `this is ErrorReceiptResponseHelper`

#### Returns

`this is ErrorReceiptResponseHelper`

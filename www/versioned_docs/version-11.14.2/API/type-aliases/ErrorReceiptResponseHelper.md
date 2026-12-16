# Type Alias: ErrorReceiptResponseHelper

> **ErrorReceiptResponseHelper** = `object`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:53](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L53)

## Properties

### statusReceipt

> `readonly` **statusReceipt**: `"ERROR"`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:54](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L54)

***

### value

> `readonly` **value**: `Error`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:55](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L55)

## Methods

### match()

> **match**(`callbacks`): `void`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:56](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L56)

#### Parameters

##### callbacks

[`TransactionReceiptCallbacks`](TransactionReceiptCallbacks.md)

#### Returns

`void`

***

### isSuccess()

> **isSuccess**(): `this is SuccessfulTransactionReceiptResponseHelper`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:58](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L58)

#### Returns

`this is SuccessfulTransactionReceiptResponseHelper`

***

### isReverted()

> **isReverted**(): `this is RevertedTransactionReceiptResponseHelper`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:60](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L60)

#### Returns

`this is RevertedTransactionReceiptResponseHelper`

***

### isError()

> **isError**(): `this is ErrorReceiptResponseHelper`

Defined in: [src/utils/transactionReceipt/transactionReceipt.type.ts:62](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/transactionReceipt/transactionReceipt.type.ts#L62)

#### Returns

`this is ErrorReceiptResponseHelper`

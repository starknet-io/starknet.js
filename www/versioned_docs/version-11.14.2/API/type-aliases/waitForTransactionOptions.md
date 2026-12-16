# Type Alias: waitForTransactionOptions

> **waitForTransactionOptions** = `object`

Defined in: [src/types/lib/index.ts:348](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L348)

## Properties

### lifeCycleRetries?

> `optional` **lifeCycleRetries?**: `number`

Defined in: [src/types/lib/index.ts:353](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L353)

Define the number of retries before throwing an error for the transaction life cycle when the transaction is not found after it had a valid status.
This is useful for nodes that are not fully synced yet when connecting to service that rotate nodes.

***

### retries?

> `optional` **retries?**: `number`

Defined in: [src/types/lib/index.ts:357](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L357)

Limit status polling, including pending statuses, and receipt retries.

***

### retryInterval?

> `optional` **retryInterval?**: `number`

Defined in: [src/types/lib/index.ts:361](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L361)

Define the time interval between retries in milliseconds

***

### successStates?

> `optional` **successStates?**: ([`TransactionFinalityStatus`](TransactionFinalityStatus.md) \| [`TransactionExecutionStatus`](TransactionExecutionStatus.md))[]

Defined in: [src/types/lib/index.ts:365](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L365)

Define which states are considered as successful

***

### errorStates?

> `optional` **errorStates?**: ([`TransactionFinalityStatus`](TransactionFinalityStatus.md) \| [`TransactionExecutionStatus`](TransactionExecutionStatus.md))[]

Defined in: [src/types/lib/index.ts:369](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L369)

Define which states are considered as errors

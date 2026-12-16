# Type Alias: EXECUTION\_RESOURCES

> **EXECUTION\_RESOURCES** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1169

the resources consumed by the transaction

## Properties

### l1\_gas

> **l1\_gas**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1175

l1 gas consumed by this transaction, used for l2-->l1 messages and state updates if blobs are not used.
integer

#### Minimum

0

***

### l1\_data\_gas

> **l1\_data\_gas**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1181

data gas consumed by this transaction, 0 if blobs are not used
integer

#### Minimum

0

***

### l2\_gas

> **l2\_gas**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1187

l2 gas consumed by this transaction, used for computation and calldata
Integer

#### Minimum

0

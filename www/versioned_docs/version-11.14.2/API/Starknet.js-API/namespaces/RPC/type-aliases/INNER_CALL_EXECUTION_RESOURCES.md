# Type Alias: INNER\_CALL\_EXECUTION\_RESOURCES

> **INNER\_CALL\_EXECUTION\_RESOURCES** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1430

the resources consumed by an inner call (does not account for state diffs since data is squashed across the transaction)

## Properties

### l1\_gas

> **l1\_gas**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1435

l1 gas consumed by this transaction, used for l2-->l1 messages and state updates if blobs are not used

#### Minimum

0

***

### l2\_gas

> **l2\_gas**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1440

l2 gas consumed by this transaction, used for computation and calldata

#### Minimum

0

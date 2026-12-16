# Interface: TRANSACTION\_EXECUTION\_ERROR

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/errors.d.ts:64

## Properties

### code

> **code**: `41`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/errors.d.ts:65

***

### message

> **message**: `"Transaction execution error"`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/errors.d.ts:66

***

### data

> **data**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/errors.d.ts:67

#### transaction\_index

> **transaction\_index**: `number`

The index of the first transaction failing in a sequence of given transactions

##### Minimum

0

#### execution\_error

> **execution\_error**: [`CONTRACT_EXECUTION_ERROR_INNER`](../type-aliases/CONTRACT_EXECUTION_ERROR_INNER.md)

the execution trace up to the point of failure

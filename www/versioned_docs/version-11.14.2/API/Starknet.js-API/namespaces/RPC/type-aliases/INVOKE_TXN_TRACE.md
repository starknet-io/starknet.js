# Type Alias: INVOKE\_TXN\_TRACE

> **INVOKE\_TXN\_TRACE** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1337

A transaction trace for an invoke transaction

## Properties

### type

> **type**: [`TXN_TYPE_INVOKE`](TXN_TYPE_INVOKE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1338

***

### execute\_invocation

> **execute\_invocation**: [`REVERTIBLE_FUNCTION_INVOCATION`](REVERTIBLE_FUNCTION_INVOCATION.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1342

The trace of the __execute__ call

***

### validate\_invocation?

> `optional` **validate\_invocation?**: [`FUNCTION_INVOCATION`](FUNCTION_INVOCATION.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1343

***

### fee\_transfer\_invocation?

> `optional` **fee\_transfer\_invocation?**: [`FUNCTION_INVOCATION`](FUNCTION_INVOCATION.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1344

***

### state\_diff?

> `optional` **state\_diff?**: [`STATE_DIFF`](STATE_DIFF.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1345

***

### execution\_resources

> **execution\_resources**: [`EXECUTION_RESOURCES`](EXECUTION_RESOURCES.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1346

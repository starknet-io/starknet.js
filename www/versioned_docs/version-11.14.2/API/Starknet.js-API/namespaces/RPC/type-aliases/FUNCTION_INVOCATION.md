# Type Alias: FUNCTION\_INVOCATION

> **FUNCTION\_INVOCATION** = [`FUNCTION_CALL`](FUNCTION_CALL.md) & `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1391

Represents a function invocation along with its execution details.

## Type Declaration

### caller\_address

> **caller\_address**: [`FELT`](FELT.md)

The address of the invoking contract. 0 for the root invocation

### class\_hash

> **class\_hash**: [`FELT`](FELT.md)

The hash of the class being called

### entry\_point\_type

> **entry\_point\_type**: [`ENTRY_POINT_TYPE`](ENTRY_POINT_TYPE.md)

### call\_type

> **call\_type**: [`CALL_TYPE`](CALL_TYPE.md)

### result

> **result**: [`FELT`](FELT.md)[]

The value returned from the function invocation

### calls

> **calls**: [`NESTED_CALL`](NESTED_CALL.md)[]

The calls made by this invocation

### events

> **events**: [`ORDERED_EVENT`](ORDERED_EVENT.md)[]

The events emitted in this invocation

### messages

> **messages**: [`ORDERED_MESSAGE`](ORDERED_MESSAGE.md)[]

The messages sent by this invocation to L1

### execution\_resources

> **execution\_resources**: [`INNER_CALL_EXECUTION_RESOURCES`](INNER_CALL_EXECUTION_RESOURCES.md)

Resources consumed by the call tree rooted at this given call (including the root)

### is\_reverted

> **is\_reverted**: `boolean`

true if this inner call panicked

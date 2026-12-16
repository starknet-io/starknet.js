# Type Alias: CASM\_COMPILED\_CONTRACT\_CLASS

> **CASM\_COMPILED\_CONTRACT\_CLASS** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:5

Starknet get compiled CASM result

## Properties

### entry\_points\_by\_type

> **entry\_points\_by\_type**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:6

#### CONSTRUCTOR

> **CONSTRUCTOR**: [`CASM_ENTRY_POINT`](CASM_ENTRY_POINT.md)[]

#### EXTERNAL

> **EXTERNAL**: [`CASM_ENTRY_POINT`](CASM_ENTRY_POINT.md)[]

#### L1\_HANDLER

> **L1\_HANDLER**: [`CASM_ENTRY_POINT`](CASM_ENTRY_POINT.md)[]

***

### bytecode

> **bytecode**: [`FELT`](FELT.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:11

***

### prime

> **prime**: [`NUM_AS_HEX`](NUM_AS_HEX.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:12

***

### compiler\_version

> **compiler\_version**: `string`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:13

***

### hints

> **hints**: \[`number` \| [`HINT`](HINT.md)[], `number` \| [`HINT`](HINT.md)[]\][]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:17

Array of 2-tuple of pc value and an array of hints to execute.

***

### bytecode\_segment\_lengths?

> `optional` **bytecode\_segment\_lengths?**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:22

a list of sizes of segments in the bytecode, each segment is hashed individually when computing the bytecode hash.
Integer

# Type Alias: EMITTED\_EVENT

> **EMITTED\_EVENT** = [`EVENT`](EVENT.md) & `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:260

## Type Declaration

### transaction\_hash

> **transaction\_hash**: [`TXN_HASH`](TXN_HASH.md)

The transaction that emitted the event

### transaction\_index

> **transaction\_index**: `number`

The index of the transaction in the block by which the event was emitted

#### Minimum

0

### event\_index

> **event\_index**: `number`

The index of the event in the transaction by which it was emitted

#### Minimum

0

### block\_hash?

> `optional` **block\_hash?**: [`BLOCK_HASH`](BLOCK_HASH.md)

The hash of the block in which the event was emitted

### block\_number?

> `optional` **block\_number?**: [`BLOCK_NUMBER`](BLOCK_NUMBER.md)

The number of the block in which the event was emitted

#### Minimum

0

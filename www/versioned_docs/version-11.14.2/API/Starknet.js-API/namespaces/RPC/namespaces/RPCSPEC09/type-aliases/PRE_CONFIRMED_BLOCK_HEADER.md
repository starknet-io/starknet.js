# Type Alias: PRE\_CONFIRMED\_BLOCK\_HEADER

> **PRE\_CONFIRMED\_BLOCK\_HEADER** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:324

## Properties

### block\_number

> **block\_number**: [`BLOCK_NUMBER`](BLOCK_NUMBER.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:328

The block number of the block that the proposer is currently building. Note that this is a local view of the node, whose accuracy depends on its polling interval length.

***

### timestamp

> **timestamp**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:332

The time in which the block was created, encoded in Unix time

***

### sequencer\_address

> **sequencer\_address**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:336

The StarkNet identity of the sequencer submitting this block

***

### l1\_gas\_price

> **l1\_gas\_price**: [`RESOURCE_PRICE`](RESOURCE_PRICE.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:340

The price of l1 gas in the block

***

### l2\_gas\_price

> **l2\_gas\_price**: [`RESOURCE_PRICE`](RESOURCE_PRICE.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:344

The price of l2 gas in the block

***

### l1\_data\_gas\_price

> **l1\_data\_gas\_price**: [`RESOURCE_PRICE`](RESOURCE_PRICE.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:348

The price of l1 data gas in the block

***

### l1\_da\_mode

> **l1\_da\_mode**: [`L1_DA_MODE`](L1_DA_MODE.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:352

specifies whether the data of this block is published via blob data or calldata

***

### starknet\_version

> **starknet\_version**: `string`

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:356

Semver of the current Starknet protocol

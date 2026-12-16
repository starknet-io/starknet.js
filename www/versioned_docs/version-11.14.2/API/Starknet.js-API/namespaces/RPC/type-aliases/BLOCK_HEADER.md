# Type Alias: BLOCK\_HEADER

> **BLOCK\_HEADER** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:470

## Properties

### block\_hash

> **block\_hash**: [`BLOCK_HASH`](BLOCK_HASH.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:474

The hash of the block

***

### parent\_hash

> **parent\_hash**: [`BLOCK_HASH`](BLOCK_HASH.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:478

The hash of the block's parent

***

### block\_number

> **block\_number**: [`BLOCK_NUMBER`](BLOCK_NUMBER.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:482

The block number

***

### new\_root

> **new\_root**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:486

The new global state root

***

### timestamp

> **timestamp**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:490

The time in which the block was created, in seconds since Unix epoch

***

### sequencer\_address

> **sequencer\_address**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:494

The address of the sequencer who created the block

***

### l1\_gas\_price

> **l1\_gas\_price**: [`RESOURCE_PRICE`](RESOURCE_PRICE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:498

The price of L1 gas in the block

***

### l2\_gas\_price

> **l2\_gas\_price**: [`RESOURCE_PRICE`](RESOURCE_PRICE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:502

The price of L2 gas in the block

***

### l1\_data\_gas\_price

> **l1\_data\_gas\_price**: [`RESOURCE_PRICE`](RESOURCE_PRICE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:506

The price of L1 data gas in the block

***

### l1\_da\_mode

> **l1\_da\_mode**: [`L1_DA_MODE`](L1_DA_MODE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:510

The mode of data availability for the block

***

### starknet\_version

> **starknet\_version**: `string`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:514

Semver of the current Starknet protocol

***

### event\_commitment

> **event\_commitment**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:519

The root of Merkle Patricia trie for events in the block.
For (old) blocks where this data is not available value is 0x0

***

### transaction\_commitment

> **transaction\_commitment**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:524

The root of Merkle Patricia trie for transactions in the block.
For (old) blocks where this data is not available value is 0x0

***

### receipt\_commitment

> **receipt\_commitment**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:529

The root of Merkle Patricia trie for receipts in the block.
For (old) blocks where this data is not available value is 0x0

***

### state\_diff\_commitment

> **state\_diff\_commitment**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:534

The state diff commitment hash in the block.
For (old) blocks where this data is not available value is 0x0

***

### event\_count

> **event\_count**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:539

The number of events in the block

#### Minimum

0

***

### transaction\_count

> **transaction\_count**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:544

The number of transactions in the block

#### Minimum

0

***

### state\_diff\_length

> **state\_diff\_length**: `number`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:550

The length of the state diff in the block.
For (old) blocks where this data is not available value is 0x0

#### Minimum

0

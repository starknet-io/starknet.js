# Type Alias: StorageProof

> **StorageProof** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:105

Response for starknet_getStorageProof (merkle paths)

## Properties

### classes\_proof

> **classes\_proof**: [`NODE_HASH_TO_NODE_MAPPING`](NODE_HASH_TO_NODE_MAPPING.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:106

***

### contracts\_proof

> **contracts\_proof**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:107

#### nodes

> **nodes**: [`NODE_HASH_TO_NODE_MAPPING`](NODE_HASH_TO_NODE_MAPPING.md)

The nodes in the union of the paths from the contracts tree root to the requested leaves

#### contract\_leaves\_data

> **contract\_leaves\_data**: `object`[]

The nonce and class hash for each requested contract address, in the order in which they appear in the request. These values are needed to construct the associated leaf node

***

### contracts\_storage\_proofs

> **contracts\_storage\_proofs**: [`NODE_HASH_TO_NODE_MAPPING`](NODE_HASH_TO_NODE_MAPPING.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:121

***

### global\_roots

> **global\_roots**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/nonspec.d.ts:122

#### contracts\_tree\_root

> **contracts\_tree\_root**: [`FELT`](FELT.md)

#### classes\_tree\_root

> **classes\_tree\_root**: [`FELT`](FELT.md)

#### block\_hash

> **block\_hash**: [`FELT`](FELT.md)

the associated block hash (needed in case the caller used a block tag for the block_id parameter)

# Type Alias: STATE\_DIFF

> **STATE\_DIFF** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:372

The change in state applied in this block

## Properties

### storage\_diffs

> **storage\_diffs**: [`CONTRACT_STORAGE_DIFF_ITEM`](CONTRACT_STORAGE_DIFF_ITEM.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:376

The changes in storage per contract address

***

### deprecated\_declared\_classes

> **deprecated\_declared\_classes**: [`FELT`](FELT.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:380

Deprecated classes declared in this block

***

### declared\_classes

> **declared\_classes**: [`NEW_CLASSES`](NEW_CLASSES.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:384

New classes declared in this block, with their declared class hash and compiled class hash

***

### deployed\_contracts

> **deployed\_contracts**: [`DEPLOYED_CONTRACT_ITEM`](DEPLOYED_CONTRACT_ITEM.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:388

A new contract deployed as part of the state update

***

### replaced\_classes

> **replaced\_classes**: [`REPLACED_CLASS`](REPLACED_CLASS.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:392

The list of contracts whose class was replaced

***

### nonces

> **nonces**: [`NONCE_UPDATE`](NONCE_UPDATE.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:396

The updated nonce per contract address

***

### migrated\_compiled\_classes?

> `optional` **migrated\_compiled\_classes?**: `object`[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:400

The list of class hash and the new Blake-migrated compiled class hash pair

#### class\_hash

> **class\_hash**: [`FELT`](FELT.md)

#### compiled\_class\_hash

> **compiled\_class\_hash**: [`FELT`](FELT.md)

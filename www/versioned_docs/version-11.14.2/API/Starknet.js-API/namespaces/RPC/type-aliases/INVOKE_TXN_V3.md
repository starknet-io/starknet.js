# Type Alias: INVOKE\_TXN\_V3

> **INVOKE\_TXN\_V3** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:801

## Properties

### type

> **type**: [`TXN_TYPE_INVOKE`](TXN_TYPE_INVOKE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:802

***

### sender\_address

> **sender\_address**: [`ADDRESS`](ADDRESS.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:803

***

### calldata

> **calldata**: [`FELT`](FELT.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:804

***

### version

> **version**: *typeof* [`V3`](../variables/ETransactionVersion.md#v3) \| *typeof* [`F3`](../variables/ETransactionVersion.md#f3)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:805

***

### signature

> **signature**: [`SIGNATURE`](SIGNATURE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:806

***

### nonce

> **nonce**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:807

***

### resource\_bounds

> **resource\_bounds**: [`RESOURCE_BOUNDS_MAPPING`](RESOURCE_BOUNDS_MAPPING.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:808

***

### tip

> **tip**: [`u64`](u64.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:809

***

### paymaster\_data

> **paymaster\_data**: [`FELT`](FELT.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:810

***

### account\_deployment\_data

> **account\_deployment\_data**: [`FELT`](FELT.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:811

***

### nonce\_data\_availability\_mode

> **nonce\_data\_availability\_mode**: [`DA_MODE`](DA_MODE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:812

***

### fee\_data\_availability\_mode

> **fee\_data\_availability\_mode**: [`DA_MODE`](DA_MODE.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:813

***

### proof\_facts?

> `optional` **proof\_facts?**: [`PROOF_FACTS`](PROOF_FACTS.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:817

Proof facts for the transaction. An empty array is returned if no proof facts exist for the transaction

# Type Alias: FEE\_ESTIMATE\_COMMON

> **FEE\_ESTIMATE\_COMMON** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1058

Common properties for fee estimation

## Properties

### l1\_gas\_consumed

> **l1\_gas\_consumed**: [`u64`](u64.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1063

The Ethereum gas consumption of the transaction, charged for L1->L2 messages and, depending on the block's DA_MODE, state diffs.
Prev. name gas_consumed

***

### l1\_gas\_price

> **l1\_gas\_price**: [`u128`](u128.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1068

The gas price (in wei or fri, depending on the tx version) that was used in the cost estimation.
Prev. name gas_price

***

### l2\_gas\_consumed

> **l2\_gas\_consumed**: [`u64`](u64.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1072

The L2 gas consumption of the transaction.

***

### l2\_gas\_price

> **l2\_gas\_price**: [`u128`](u128.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1076

The L2 gas price (in wei or fri, depending on the tx version) that was used in the cost estimation.

***

### l1\_data\_gas\_consumed

> **l1\_data\_gas\_consumed**: [`u64`](u64.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1081

The Ethereum data gas consumption of the transaction.
Prev. name data_gas_consumed

***

### l1\_data\_gas\_price

> **l1\_data\_gas\_price**: [`u128`](u128.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1086

The data gas price (in wei or fri, depending on the tx version) that was used in the cost estimation.
Prev. name data_gas_price

***

### overall\_fee

> **overall\_fee**: [`u128`](u128.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1090

The estimated fee for the transaction (in wei or fri, depending on the tx version), equals to l1_gas_consumed*l1_gas_price + l1_data_gas_consumed*l1_data_gas_price + l2_gas_consumed*l2_gas_price

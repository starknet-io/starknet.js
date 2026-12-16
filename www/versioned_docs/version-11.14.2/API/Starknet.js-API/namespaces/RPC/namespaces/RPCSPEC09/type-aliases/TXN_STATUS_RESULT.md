# Type Alias: TXN\_STATUS\_RESULT

> **TXN\_STATUS\_RESULT** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:1061

Transaction status result, including finality status and execution status

## Properties

### finality\_status

> **finality\_status**: [`TXN_STATUS`](TXN_STATUS.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:1062

***

### execution\_status?

> `optional` **execution\_status?**: [`TXN_EXECUTION_STATUS`](TXN_EXECUTION_STATUS.md)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:1063

***

### failure\_reason?

> `optional` **failure\_reason?**: `string`

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:1067

The failure reason, only appears if execution_status is REVERTED

# Type Alias: CONTRACT\_EXECUTION\_ERROR\_INNER

> **CONTRACT\_EXECUTION\_ERROR\_INNER** = \{ `contract_address`: [`ADDRESS`](ADDRESS.md); `class_hash`: [`FELT`](FELT.md); `selector`: [`FELT`](FELT.md); `error`: [`CONTRACT_EXECUTION_ERROR`](CONTRACT_EXECUTION_ERROR.md); \} \| `string`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:1240

structured error that can later be processed by wallets or sdks.
error frame or the error raised during execution

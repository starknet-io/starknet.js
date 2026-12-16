# Type Alias: PoseidonFn

> **PoseidonFn** = `ReturnType`\<*typeof* [`poseidon`](../../../../hash/namespaces/poseidon/functions/poseidon.md)\> & `object`

Defined in: node\_modules/@scure/starknet/index.d.ts:257

Poseidon permutation instance returned by the Starknet helpers.

## Type Declaration

### m

> **m**: `number`

Total permutation width (`rate + capacity`).

### rate

> **rate**: `number`

Number of message elements absorbed per permutation.

### capacity

> **capacity**: `number`

Number of capacity elements reserved for domain separation.

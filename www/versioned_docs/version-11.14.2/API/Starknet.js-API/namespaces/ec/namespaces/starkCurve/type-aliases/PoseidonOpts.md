# Type Alias: PoseidonOpts

> **PoseidonOpts** = `object`

Defined in: node\_modules/@scure/starknet/index.d.ts:243

Poseidon permutation configuration.

## Properties

### Fp

> **Fp**: `IField`\<`bigint`\>

Defined in: node\_modules/@scure/starknet/index.d.ts:245

Prime field used by the permutation.

***

### rate

> **rate**: `number`

Defined in: node\_modules/@scure/starknet/index.d.ts:247

Number of message elements absorbed per permutation.

***

### capacity

> **capacity**: `number`

Defined in: node\_modules/@scure/starknet/index.d.ts:249

Number of capacity elements reserved for domain separation.

***

### roundsFull

> **roundsFull**: `number`

Defined in: node\_modules/@scure/starknet/index.d.ts:252

Count of full rounds with a nonlinear layer on every lane; must be even so Poseidon can
split them around the partial rounds.

***

### roundsPartial

> **roundsPartial**: `number`

Defined in: node\_modules/@scure/starknet/index.d.ts:254

Count of partial rounds with a nonlinear layer on one lane.

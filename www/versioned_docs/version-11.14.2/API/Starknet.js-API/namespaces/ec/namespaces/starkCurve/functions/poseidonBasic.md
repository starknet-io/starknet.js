# Function: poseidonBasic()

> **poseidonBasic**(`opts`, `mds`): [`PoseidonFn`](../type-aliases/PoseidonFn.md)

Defined in: node\_modules/@scure/starknet/index.d.ts:286

Creates a Poseidon permutation from explicit parameters and an MDS matrix.

## Parameters

### opts

[`PoseidonOpts`](../type-aliases/PoseidonOpts.md)

Poseidon permutation parameters. See [PoseidonOpts](../type-aliases/PoseidonOpts.md).

### mds

`bigint`[][]

MDS matrix used by the permutation

## Returns

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation with Starknet metadata.

## Throws

On wrong Poseidon option types. TypeError

## Throws

On invalid Poseidon option ranges. RangeError

## Example

Create a Poseidon permutation from explicit parameters and an MDS matrix.
```ts
import { Fp251, poseidonBasic } from '@scure/starknet';
poseidonBasic(
  { Fp: Fp251, rate: 2, capacity: 1, roundsFull: 8, roundsPartial: 83 },
  [
    [3n, 1n, 1n],
    [1n, -1n, 1n],
    [1n, 1n, -2n],
  ]
);
```

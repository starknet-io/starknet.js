# Function: poseidonCreate()

> **poseidonCreate**(`opts`, `mdsAttempt?`): [`PoseidonFn`](../type-aliases/PoseidonFn.md)

Defined in: node\_modules/@scure/starknet/index.d.ts:302

Creates a Starknet-compatible Poseidon permutation from parameters and an MDS attempt index.

## Parameters

### opts

[`PoseidonOpts`](../type-aliases/PoseidonOpts.md)

Poseidon permutation parameters. See [PoseidonOpts](../type-aliases/PoseidonOpts.md).

### mdsAttempt?

`number`

attempt index used to derive the MDS matrix

## Returns

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation with Starknet metadata.

## Throws

If the derived Poseidon MDS matrix is invalid. Error

## Throws

On wrong Poseidon option or attempt types. TypeError

## Throws

On invalid Poseidon option or attempt ranges. RangeError

## Example

Create the default Starknet-compatible Poseidon permutation from parameters alone.
```ts
import { Fp251, poseidonCreate } from '@scure/starknet';
poseidonCreate({ Fp: Fp251, rate: 2, capacity: 1, roundsFull: 8, roundsPartial: 83 });
```

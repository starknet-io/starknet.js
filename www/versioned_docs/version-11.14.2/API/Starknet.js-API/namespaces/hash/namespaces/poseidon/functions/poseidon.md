# Function: poseidon()

> **poseidon**(`opts`): [`PoseidonFn`](../type-aliases/PoseidonFn.md)

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:124

## Parameters

### opts

`TArg`\<[`PoseidonOpts`](../type-aliases/PoseidonOpts.md)\>

Poseidon options. See [PoseidonOpts](../type-aliases/PoseidonOpts.md).

## Returns

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation.

## Throws

If the Poseidon options or state vector are invalid. Error

## Example

Build a Poseidon permutation from validated parameters and constants.

```ts
import { grainGenConstants, poseidon } from '@noble/curves/abstract/poseidon.js';
import { Field } from '@noble/curves/abstract/modular.js';
const Fp = Field(17n);
const constants = grainGenConstants({ Fp, t: 2, roundsFull: 8, roundsPartial: 8 });
const hash = poseidon({ ...constants, Fp, t: 2, roundsFull: 8, roundsPartial: 8, sboxPower: 3 });
const state = hash([1n, 2n]);
```

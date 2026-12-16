# Function: grainGenConstants()

> **grainGenConstants**(`opts`, `skipMDS?`): `PoseidonConstants`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:49

## Parameters

### opts

`TArg`\<[`PoseidonGrainOpts`](../type-aliases/PoseidonGrainOpts.md)\>

Poseidon grain options. See [PoseidonGrainOpts](../type-aliases/PoseidonGrainOpts.md).

### skipMDS?

`number`

Number of MDS samples to skip.

## Returns

`PoseidonConstants`

Generated constants.

## Throws

If the generated MDS matrix contains a zero denominator. Error

## Example

Generate Poseidon round constants and an MDS matrix from the Grain LFSR.

```ts
import { grainGenConstants } from '@noble/curves/abstract/poseidon.js';
import { Field } from '@noble/curves/abstract/modular.js';
const Fp = Field(17n);
const constants = grainGenConstants({ Fp, t: 2, roundsFull: 8, roundsPartial: 8 });
```

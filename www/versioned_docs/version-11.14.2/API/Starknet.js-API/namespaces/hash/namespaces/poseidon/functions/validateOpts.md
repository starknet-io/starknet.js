# Function: validateOpts()

> **validateOpts**(`opts`): `Readonly`\<\{ `rounds`: `number`; `sboxFn`: (`n`) => `bigint`; `roundConstants`: `bigint`[][]; `mds`: `bigint`[][]; `Fp`: `IField`\<`bigint`\>; `t`: `number`; `roundsFull`: `number`; `roundsPartial`: `number`; `sboxPower?`: `number`; `reversePartialPowIdx?`: `boolean`; \}\> & `object`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:72

## Parameters

### opts

`TArg`\<[`PoseidonOpts`](../type-aliases/PoseidonOpts.md)\>

Poseidon options. See [PoseidonOpts](../type-aliases/PoseidonOpts.md).

## Returns

`Readonly`\<\{ `rounds`: `number`; `sboxFn`: (`n`) => `bigint`; `roundConstants`: `bigint`[][]; `mds`: `bigint`[][]; `Fp`: `IField`\<`bigint`\>; `t`: `number`; `roundsFull`: `number`; `roundsPartial`: `number`; `sboxPower?`: `number`; `reversePartialPowIdx?`: `boolean`; \}\> & `object`

Normalized poseidon options.

## Throws

If the Poseidon options, constants, or MDS matrix are invalid. Error

## Example

Validate generated constants before constructing a permutation.

```ts
import { grainGenConstants, validateOpts } from '@noble/curves/abstract/poseidon.js';
import { Field } from '@noble/curves/abstract/modular.js';
const Fp = Field(17n);
const constants = grainGenConstants({ Fp, t: 2, roundsFull: 8, roundsPartial: 8 });
const opts = validateOpts({ ...constants, Fp, t: 2, roundsFull: 8, roundsPartial: 8, sboxPower: 3 });
```

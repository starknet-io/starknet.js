# Type Alias: PoseidonBasicOpts

> **PoseidonBasicOpts** = `object`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:13

Core Poseidon permutation parameters shared by all variants.

## Properties

### Fp

> **Fp**: `IField`\<`bigint`\>

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:15

Prime field used by the permutation.

***

### t

> **t**: `number`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:17

Poseidon width `t = rate + capacity`.

***

### roundsFull

> **roundsFull**: `number`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:19

Number of full S-box rounds.

***

### roundsPartial

> **roundsPartial**: `number`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:21

Number of partial S-box rounds.

***

### isSboxInverse?

> `optional` **isSboxInverse?**: `boolean`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:23

Whether to use the inverse S-box variant.

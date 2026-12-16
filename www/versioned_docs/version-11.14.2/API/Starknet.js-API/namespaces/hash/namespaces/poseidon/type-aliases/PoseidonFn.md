# Type Alias: PoseidonFn()

> **PoseidonFn** = `bigint`[]

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:102

Poseidon permutation callable.

> **PoseidonFn**(`values`): `bigint`[]

## Parameters

### values

`bigint`[]

Poseidon state vector. Non-canonical bigints are normalized with `Fp.create(...)`.

## Returns

`bigint`[]

Permuted state vector.

## Properties

### roundConstants

> **roundConstants**: `bigint`[][]

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:105

Round constants captured by the permutation instance.

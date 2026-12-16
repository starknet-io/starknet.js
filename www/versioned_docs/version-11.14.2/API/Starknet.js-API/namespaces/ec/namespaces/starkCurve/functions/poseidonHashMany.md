# Function: poseidonHashMany()

> **poseidonHashMany**(`values`, `fn?`): `bigint`

Defined in: node\_modules/@scure/starknet/index.d.ts:373

Hashes a list of field elements with Poseidon sponge padding.
Appends `1n`, zero-pads to a multiple of the permutation rate, then absorbs each rate-sized block into the zero state.

## Parameters

### values

`bigint`[]

field elements to hash

### fn?

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation to use; custom functions are trusted to return a valid state vector

## Returns

`bigint`

Poseidon hash result.

## Throws

If internal Poseidon sponge sizing invariants fail unexpectedly. Error

## Throws

On wrong `values` argument types. TypeError

## Example

Hash a list of field elements with Poseidon sponge padding.
```ts
poseidonHashMany([1n, 2n, 3n]);
```

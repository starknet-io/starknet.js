# Function: poseidonHashSingle()

> **poseidonHashSingle**(`x`, `fn?`): `bigint`

Defined in: node\_modules/@scure/starknet/index.d.ts:358

Hashes a single field element with Poseidon.
Applies the 1-input Starknet padding/domain-separation rule `fn([x, 0n, 1n])[0]`.

## Parameters

### x

`bigint`

field element to hash

### fn?

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation to use

## Returns

`bigint`

Poseidon hash result.

## Example

Hash one field element with Poseidon.
```ts
poseidonHashSingle(1n);
```

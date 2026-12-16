# Function: poseidonHash()

> **poseidonHash**(`x`, `y`, `fn?`): `bigint`

Defined in: node\_modules/@scure/starknet/index.d.ts:331

Hashes two field elements with the default Starknet Poseidon permutation.
Applies the 2-input Starknet padding/domain-separation rule `fn([x, y, 2n])[0]`.

## Parameters

### x

`bigint`

first field element

### y

`bigint`

second field element

### fn?

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation to use

## Returns

`bigint`

Poseidon hash result.

## Example

Hash two field elements with Starknet Poseidon.
```ts
poseidonHash(1n, 2n);
```

# Variable: poseidonSmall

> `const` **poseidonSmall**: [`PoseidonFn`](../type-aliases/PoseidonFn.md)

Defined in: node\_modules/@scure/starknet/index.d.ts:317

Default Starknet Poseidon permutation.
Uses the fixed width-3 vector-backed MDS matrix, not the generated `HadesMDS` path from [poseidonCreate](../functions/poseidonCreate.md).

## Param

**values**

Poseidon state vector to permute.

## Returns

Permuted Poseidon state vector.

## Example

Run the default width-3 Poseidon permutation directly, or feed it into the
standard 2-input hash helper.
```ts
import { poseidonHash, poseidonSmall } from '@scure/starknet';
poseidonSmall([1n, 2n, 3n]);
poseidonHash(1n, 2n, poseidonSmall);
```

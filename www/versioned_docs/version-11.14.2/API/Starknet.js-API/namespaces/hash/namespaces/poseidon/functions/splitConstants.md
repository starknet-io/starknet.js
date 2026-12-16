# Function: splitConstants()

> **splitConstants**(`rc`, `t`): `bigint`[][]

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:96

## Parameters

### rc

`bigint`[]

Flattened round constants.

### t

`number`

Poseidon width.

## Returns

`bigint`[][]

Constants grouped by round.

## Throws

If the width or flattened constant array is invalid. Error

## Example

Regroup a flat constant list into per-round chunks.

```ts
const rounds = splitConstants([1n, 2n, 3n, 4n], 2);
```

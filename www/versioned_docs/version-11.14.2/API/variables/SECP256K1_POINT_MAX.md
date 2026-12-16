# Variable: SECP256K1\_POINT\_MAX

> `const` **SECP256K1\_POINT\_MAX**: `bigint`

Defined in: [src/utils/cairoDataTypes/secp256k1Point.ts:21](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/cairoDataTypes/secp256k1Point.ts#L21)

The largest number the 512 bits of a Secp256k1Point can hold : both coordinates at their
maximum. It is only a bound : a point must also be on the curve, and this value is not, so
`new CairoSecp256k1Point(SECP256K1_POINT_MAX)` throws.

## Example

```typescript
const result = SECP256K1_POINT_MAX === (1n << 512n) - 1n;
// result = true
```

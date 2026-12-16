# Type Alias: WeierstrassExtraOpts\<T\>

> **WeierstrassExtraOpts**\<`T`\> = `Partial`\<\{ `Fp`: `IField`\<`T`\>; `Fn`: `IField`\<`bigint`\>; `allowInfinityPoint`: `boolean`; `endo`: [`EndomorphismOpts`](EndomorphismOpts.md); `randomBytes`: (`bytesLength?`) => `TRet`\<`Uint8Array`\>; `isTorsionFree`: (`c`, `point`) => `boolean`; `clearCofactor`: (`c`, `point`) => [`WeierstrassPoint`](../interfaces/WeierstrassPoint.md)\<`T`\>; `fromBytes`: (`bytes`) => [`AffinePoint`](AffinePoint.md)\<`T`\>; `toBytes`: (`c`, `point`, `isCompressed`) => `TRet`\<`Uint8Array`\>; \}\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:199

Optional helpers and overrides for a Weierstrass point constructor.

When a cofactor != 1, there can be effective methods to:
1. Determine whether a point is torsion-free
2. Clear torsion component

## Type Parameters

### T

`T`

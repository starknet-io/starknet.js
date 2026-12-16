# Function: weierstrass()

> **weierstrass**\<`T`\>(`params`, `extraOpts?`): [`WeierstrassPointCons`](../interfaces/WeierstrassPointCons.md)\<`T`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:347

Creates weierstrass Point constructor, based on specified curve options.

See [WeierstrassOpts](../type-aliases/WeierstrassOpts.md).

## Type Parameters

### T

`T`

## Parameters

### params

[`WeierstrassOpts`](../type-aliases/WeierstrassOpts.md)\<`T`\>

Curve parameters. See [WeierstrassOpts](../type-aliases/WeierstrassOpts.md).

### extraOpts?

`Partial`\<\{ `Fp`: `IField`\<`T`\>; `Fn`: `IField`\<`bigint`\>; `allowInfinityPoint`: `boolean`; `endo`: [`EndomorphismOpts`](../type-aliases/EndomorphismOpts.md); `randomBytes`: (`bytesLength?`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>; `isTorsionFree`: (`c`, `point`) => `boolean`; `clearCofactor`: (`c`, `point`) => [`WeierstrassPoint`](../interfaces/WeierstrassPoint.md)\<`T`\>; `fromBytes`: (`bytes`) => [`AffinePoint`](../type-aliases/AffinePoint.md)\<`T`\>; `toBytes`: (`c`, `point`, `isCompressed`) => `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>; \}\>

Optional helpers and overrides. See [WeierstrassExtraOpts](../type-aliases/WeierstrassExtraOpts.md).

## Returns

[`WeierstrassPointCons`](../interfaces/WeierstrassPointCons.md)\<`T`\>

Weierstrass point constructor.

## Throws

If the curve parameters, overrides, or point codecs are invalid. Error

## Example

Construct a point type from explicit Weierstrass curve parameters.

```js
const opts = {
  p: 0xfffffffffffffffffffffffffffffffeffffac73n,
  n: 0x100000000000000000001b8fa16dfab9aca16b6b3n,
  h: 1n,
  a: 0n,
  b: 7n,
  Gx: 0x3b4c382ce37aa192a4019e763036f4f5dd4d7ebbn,
  Gy: 0x938cf935318fdced6bc28286531733c3f03c4feen,
};
const secp160k1_Point = weierstrass(opts);
```

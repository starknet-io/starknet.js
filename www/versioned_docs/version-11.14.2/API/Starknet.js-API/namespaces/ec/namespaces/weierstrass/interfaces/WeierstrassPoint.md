# Interface: WeierstrassPoint\<T\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:120

Projective XYZ point used by short Weierstrass curves.

## Extends

- `CurvePoint`\<`T`, `WeierstrassPoint`\<`T`\>\>

## Type Parameters

### T

`T`

## Properties

### X

> `readonly` **X**: `T`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:122

projective X coordinate. Different from affine x.

***

### Y

> `readonly` **Y**: `T`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:124

projective Y coordinate. Different from affine y.

***

### Z

> `readonly` **Z**: `T`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:126

projective z coordinate

#### Overrides

`CurvePoint.Z`

## Accessors

### x

#### Get Signature

> **get** **x**(): `T`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:128

affine x coordinate. Different from projective X.

##### Returns

`T`

#### Overrides

`CurvePoint.x`

***

### y

#### Get Signature

> **get** **y**(): `T`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:130

affine y coordinate. Different from projective Y.

##### Returns

`T`

#### Overrides

`CurvePoint.y`

## Methods

### toBytes()

> **toBytes**(`isCompressed?`): `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:136

Encode the point into compressed or uncompressed SEC1 bytes.

#### Parameters

##### isCompressed?

`boolean`

Whether to use the compressed form.

#### Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Encoded point bytes.

#### Overrides

`CurvePoint.toBytes`

***

### toHex()

> **toHex**(`isCompressed?`): `string`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:142

Encode the point into compressed or uncompressed SEC1 hex.

#### Parameters

##### isCompressed?

`boolean`

Whether to use the compressed form.

#### Returns

`string`

Encoded point hex.

#### Overrides

`CurvePoint.toHex`

***

### mulAddUnsafe()

> **mulAddUnsafe**(`a`, `other`, `b`): `WeierstrassPoint`\<`T`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:153

Double-scalar multiplication `a⋅this + b⋅other` via Strauss–Shamir: both scalar walks
share one doubling chain, and GLV endomorphism (when the curve has one) halves the chain
again by splitting each scalar. 1.3-1.7x faster than two `multiplyUnsafe()` calls.
Not constant-time: only for public scalars, e.g. ECDSA verification's `u1⋅G + u2⋅P`.

#### Parameters

##### a

`bigint`

Scalar for this point.

##### other

`WeierstrassPoint`\<`T`\>

Second point.

##### b

`bigint`

Scalar for the second point.

#### Returns

`WeierstrassPoint`\<`T`\>

Combined product point.

***

### double()

> **double**(): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:30

Double the point.

#### Returns

`WeierstrassPoint`

Doubled point.

#### Inherited from

`CurvePoint.double`

***

### negate()

> **negate**(): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:35

Negate the point.

#### Returns

`WeierstrassPoint`

Negated point.

#### Inherited from

`CurvePoint.negate`

***

### add()

> **add**(`other`): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:41

Add another point from the same curve.

#### Parameters

##### other

`WeierstrassPoint`

Point to add.

#### Returns

`WeierstrassPoint`

Sum point.

#### Inherited from

`CurvePoint.add`

***

### subtract()

> **subtract**(`other`): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:47

Subtract another point from the same curve.

#### Parameters

##### other

`WeierstrassPoint`

Point to subtract.

#### Returns

`WeierstrassPoint`

Difference point.

#### Inherited from

`CurvePoint.subtract`

***

### equals()

> **equals**(`other`): `boolean`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:53

Compare two points for equality.

#### Parameters

##### other

`WeierstrassPoint`

Point to compare.

#### Returns

`boolean`

Whether the points are equal.

#### Inherited from

`CurvePoint.equals`

***

### multiply()

> **multiply**(`scalar`): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:61

Multiply the point by a scalar in constant time.
Implementations keep the subgroup-scalar contract strict and may reject
`0` instead of returning the identity point.

#### Parameters

##### scalar

`bigint`

Scalar multiplier.

#### Returns

`WeierstrassPoint`

Product point.

#### Inherited from

`CurvePoint.multiply`

***

### assertValidity()

> **assertValidity**(): `void`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:63

Assert that the point satisfies the curve equation and subgroup checks.

#### Returns

`void`

#### Inherited from

`CurvePoint.assertValidity`

***

### clearCofactor()

> **clearCofactor**(): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:68

Map the point into the prime-order subgroup when the curve requires it.

#### Returns

`WeierstrassPoint`

Prime-order point.

#### Inherited from

`CurvePoint.clearCofactor`

***

### is0()

> **is0**(): `boolean`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:73

Check whether the point is the point at infinity.

#### Returns

`boolean`

Whether the point is zero.

#### Inherited from

`CurvePoint.is0`

***

### isTorsionFree()

> **isTorsionFree**(): `boolean`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:78

Check whether the point belongs to the prime-order subgroup.

#### Returns

`boolean`

Whether the point is torsion-free.

#### Inherited from

`CurvePoint.isTorsionFree`

***

### isSmallOrder()

> **isSmallOrder**(): `boolean`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:83

Check whether the point lies in a small torsion subgroup.

#### Returns

`boolean`

Whether the point has small order.

#### Inherited from

`CurvePoint.isSmallOrder`

***

### multiplyUnsafe()

> **multiplyUnsafe**(`scalar`): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:91

Multiply the point by a scalar without constant-time guarantees.
Public-scalar callers that need `0` should use this method instead of
relying on `multiply(...)` to return the identity point.

#### Parameters

##### scalar

`bigint`

Scalar multiplier.

#### Returns

`WeierstrassPoint`

Product point.

#### Inherited from

`CurvePoint.multiplyUnsafe`

***

### precompute()

> **precompute**(`windowSize?`, `isLazy?`): `WeierstrassPoint`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:102

Massively speeds up `p.multiply(n)` by using precompute tables (caching).
See ScalarMultiplier.
Cache state lives in internal WeakMaps keyed by point identity, not on the point object.
Repeating `precompute(...)` for the same point identity replaces the remembered window size
and forces table regeneration for that point.

#### Parameters

##### windowSize?

`number`

Precompute window size.

##### isLazy?

`boolean`

calculate cache now. Default (true) ensures it's deferred to first `multiply()`

#### Returns

`WeierstrassPoint`

Same point instance with precompute tables attached.

#### Inherited from

`CurvePoint.precompute`

***

### toAffine()

> **toAffine**(`invertedZ?`): [`AffinePoint`](../type-aliases/AffinePoint.md)\<`T`\>

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:108

Converts point to 2D xy affine coordinates.

#### Parameters

##### invertedZ?

`T`

Optional inverted Z coordinate for batch normalization.

#### Returns

[`AffinePoint`](../type-aliases/AffinePoint.md)\<`T`\>

Affine x/y coordinates.

#### Inherited from

`CurvePoint.toAffine`

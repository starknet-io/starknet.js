# Interface: WeierstrassPointCons\<T\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:156

Constructor and metadata helpers for Weierstrass points.

## Extends

- `CurvePointCons`\<[`WeierstrassPoint`](WeierstrassPoint.md)\<`T`\>\>

## Type Parameters

### T

`T`

## Constructors

### Constructor

> **new WeierstrassPointCons**(`X`, `Y`, `Z`): [`WeierstrassPoint`](WeierstrassPoint.md)\<`T`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:158

Does NOT validate if the point is valid. Use `.assertValidity()`.

#### Parameters

##### X

`T`

##### Y

`T`

##### Z

`T`

#### Returns

[`WeierstrassPoint`](WeierstrassPoint.md)\<`T`\>

#### Inherited from

`CurvePointCons<WeierstrassPoint<T>>.constructor`

## Properties

### BASE

> **BASE**: [`WeierstrassPoint`](WeierstrassPoint.md)

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:129

Canonical subgroup generator.

#### Inherited from

`CurvePointCons.BASE`

***

### ZERO

> **ZERO**: [`WeierstrassPoint`](WeierstrassPoint.md)

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:131

Point at infinity.

#### Inherited from

`CurvePointCons.ZERO`

***

### Fp

> **Fp**: `IField`\<`T`\>

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:133

Field for basic curve math

#### Inherited from

`CurvePointCons.Fp`

***

### Fn

> **Fn**: `IField`\<`bigint`\>

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:135

Scalar field, for scalars in multiply and others

#### Inherited from

`CurvePointCons.Fn`

***

### \[hasInstance\]

> **\[hasInstance\]**: (`item`) => `boolean`

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:127

Runtime brand check for points created by this constructor.

#### Parameters

##### item

`unknown`

Value to test.

#### Returns

`boolean`

Whether the value is a point from this constructor.

#### Inherited from

`CurvePointCons.[hasInstance]`

## Methods

### CURVE()

> **CURVE**(): [`WeierstrassOpts`](../type-aliases/WeierstrassOpts.md)\<`T`\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:163

Return the curve parameters captured by this point constructor.

#### Returns

[`WeierstrassOpts`](../type-aliases/WeierstrassOpts.md)\<`T`\>

Curve parameters.

***

### fromAffine()

> **fromAffine**(`p`): [`WeierstrassPoint`](WeierstrassPoint.md)

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:143

Create one point from affine coordinates.
Does NOT validate curve, subgroup, or wrapper invariants.
Use `.assertValidity()` on adversarial inputs.

#### Parameters

##### p

[`AffinePoint`](../type-aliases/AffinePoint.md)\<`T`\>

Affine point coordinates.

#### Returns

[`WeierstrassPoint`](WeierstrassPoint.md)

Point instance.

#### Inherited from

`CurvePointCons.fromAffine`

***

### fromBytes()

> **fromBytes**(`bytes`): [`WeierstrassPoint`](WeierstrassPoint.md)

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:150

Decode a point from the canonical byte encoding.

#### Parameters

##### bytes

`Uint8Array`

Encoded point bytes.
Implementations MUST treat `bytes` as read-only.

#### Returns

[`WeierstrassPoint`](WeierstrassPoint.md)

Point instance.

#### Inherited from

`CurvePointCons.fromBytes`

***

### fromHex()

> **fromHex**(`hex`): [`WeierstrassPoint`](WeierstrassPoint.md)

Defined in: node\_modules/@noble/curves/abstract/curve.d.ts:156

Decode a point from the canonical hex encoding.

#### Parameters

##### hex

`string`

Encoded point hex.

#### Returns

[`WeierstrassPoint`](WeierstrassPoint.md)

Point instance.

#### Inherited from

`CurvePointCons.fromHex`

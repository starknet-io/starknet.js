# Type Alias: WeierstrassOpts\<T\>

> **WeierstrassOpts**\<`T`\> = `Readonly`\<\{ `p`: `bigint`; `n`: `bigint`; `h`: `bigint`; `a`: `T`; `b`: `T`; `Gx`: `T`; `Gy`: `T`; \}\>

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:176

Weierstrass curve options.

* p: prime characteristic (order) of finite field, in which arithmetics is done
* n: order of prime subgroup a.k.a total amount of valid curve points
* h: cofactor, usually 1. h*n is group order; n is subgroup order
* a: formula param, must be in field of p
* b: formula param, must be in field of p
* Gx: x coordinate of generator point a.k.a. base point
* Gy: y coordinate of generator point

## Type Parameters

### T

`T`

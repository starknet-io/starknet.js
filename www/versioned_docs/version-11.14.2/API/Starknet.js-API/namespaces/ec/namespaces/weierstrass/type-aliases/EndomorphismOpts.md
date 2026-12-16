# Type Alias: EndomorphismOpts

> **EndomorphismOpts** = `object`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:31

When Weierstrass curve has `a=0`, it becomes Koblitz curve.
Koblitz curves allow using **efficiently-computable GLV endomorphism ψ**.
Endomorphism speeds up un-precomputed public-scalar multiplication (verification / key
recovery) by splitting a scalar into two half-width halves that share doublings.

Endomorphism consists of beta, lambda and basises:

1. GLV endomorphism ψ transforms a point: `P = (x, y) ↦ ψ(P) = (β·x mod p, y)`
2. GLV scalar decomposition transforms a scalar: `k ≡ k₁ + k₂·λ (mod n)`
3. Then these are combined: `k·P = k₁·P + k₂·ψ(P)`
4. Two 128-bit point-by-scalar multiplications + one point addition is faster than
   one 256-bit multiplication.

where
* beta: β ∈ Fₚ with β³ = 1, β ≠ 1
* lambda: λ ∈ Fₙ with λ³ = 1, λ ≠ 1
* `_splitEndoScalar` decomposes k ↦ k₁, k₂, by using reduced basis vectors.
  Gauss lattice reduction calculates them from initial basis vectors `(n, 0), (-λ, 0)`

Check out `test/misc/endomorphism.js` and
[this endomorphism gist](https://gist.github.com/paulmillr/eb670806793e84df628a7c434a873066).

## Properties

### beta

> **beta**: `bigint`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:33

Cube root of unity used by the GLV endomorphism.

***

### basises?

> `optional` **basises?**: `EndoBasis`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:35

Reduced lattice basis used for scalar splitting.

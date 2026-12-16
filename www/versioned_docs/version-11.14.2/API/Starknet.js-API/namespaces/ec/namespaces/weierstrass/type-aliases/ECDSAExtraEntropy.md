# Type Alias: ECDSAExtraEntropy

> **ECDSAExtraEntropy** = `boolean` \| `Uint8Array`

Defined in: node\_modules/@noble/curves/abstract/weierstrass.d.ts:66

Option to enable hedged signatures with improved security.

* Randomly generated k is bad, because broken CSPRNG would leak private keys.
* Deterministic k (RFC6979) is better; but is suspectible to fault attacks.

We allow using technique described in RFC6979 3.6: additional k', a.k.a. adding randomness
to deterministic sig. If CSPRNG is broken & randomness is weak, it would STILL be as secure
as ordinary sig without ExtraEntropy.

* `true` means "fetch data, from CSPRNG, incorporate it into k generation"
* `false` means "disable extra entropy, use purely deterministic k"
* `Uint8Array` passed means "incorporate following data into k generation"

See [deterministic signatures](https://paulmillr.com/posts/deterministic-signatures/).

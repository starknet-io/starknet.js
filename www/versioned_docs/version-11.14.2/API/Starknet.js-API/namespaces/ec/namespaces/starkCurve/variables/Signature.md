# Variable: Signature

> `const` **Signature**: [`ECDSASignatureCons`](../../weierstrass/type-aliases/ECDSASignatureCons.md)

Defined in: node\_modules/@scure/starknet/index.d.ts:110

Stark ECDSA signature constructor and byte decoders.
Direct alias of noble's signature class: validates `r`/`s` and supports compact, DER, and
recovered encodings.

## Example

Construct a Stark signature object and serialize it back to hex.
```ts
new Signature(1n, 2n).toHex();
```

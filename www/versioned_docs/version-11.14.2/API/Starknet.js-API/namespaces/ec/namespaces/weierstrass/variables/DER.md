# Variable: DER

> `const` **DER**: [`IDER`](../type-aliases/IDER.md)

Defined in: node\_modules/@noble/curves/abstract/der.d.ts:97

ASN.1 DER encoding utilities. ASN is very complex & fragile. Format:

    [0x30 (SEQUENCE), bytelength, 0x02 (INTEGER), intLength, R, 0x02 (INTEGER), intLength, S]

Docs: [Let's Encrypt ASN.1 guide](https://letsencrypt.org/docs/a-warm-welcome-to-asn1-and-der/) and
[Luca Deri's ASN.1 notes](https://luca.ntop.org/Teaching/Appunti/asn1.html).

## Example

ASN.1 DER encoding utilities.

```ts
const der = DER.hexFromSig({ r: 1n, s: 2n });
```

# starknet/slh-dsa

Entry point of `starknet/slh-dsa`: a signer for the SLH-DSA accounts, a post-quantum signature
based on hash functions only. Import it from `starknet/slh-dsa`, not from `starknet`:

```typescript
import { SlhDsaSigner, slhDsa } from 'starknet/slh-dsa';
const options = { accountType: 'blake2s' } as const;
const { secretKey } = slhDsa.generateKeyPair(options);
const mySigner = new SlhDsaSigner(secretKey, options);
```

The `accountType` option is required everywhere: it fixes the hash function, and a key belongs to
one type.
- `'blake2s'` is SLH-DSA-128s, built as the SHA2 instantiation of FIPS 205 (category 1), with
  BLAKE2s in place of SHA-256 and the full 32-byte ADRS.
- `'blake2s-tagged'` is SLH-DSA-128s, built as the SHAKE instantiation of FIPS 205 (category 1),
  with a tagged BLAKE2s-256 for each hash function and a 20-byte ADRS. Its signatures are
  deterministic.

Neither conforms to FIPS 205. BLAKE2s is a native instruction of Cairo, which keeps the on-chain
check cheap.

The SLH-DSA code is a copy of `@noble/post-quantum` 0.7.1 (MIT, Paul Miller), with one addition:
the BLAKE2s variant of `'blake2s'`. The hash functions of `'blake2s-tagged'` are written in
starknet.js. Status: the account contracts are not audited; a signature takes several seconds in
JavaScript and blocks the thread. Details in the documentation of `SlhDsaSigner`.

To share a post-quantum secret with another account, use `mlkem` of `starknet/falcon`: it accepts
the SLH-DSA accounts (ML-KEM-768, FIPS 203).

## Namespaces

- [slhDsa](starknet/namespaces/slhDsa/index.md)

## Classes

- [SlhDsaSigner](classes/SlhDsaSigner.md)

## Type Aliases

- [SlhDsaKeyPair](type-aliases/SlhDsaKeyPair.md)
- [SlhDsaAccountType](type-aliases/SlhDsaAccountType.md)
- [SlhDsaOptions](type-aliases/SlhDsaOptions.md)

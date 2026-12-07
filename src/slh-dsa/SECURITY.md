# Security of `starknet/slh-dsa`: the SLH-DSA signer

## What is covered

- **A key belongs to one account type.** The constructor of `SlhDsaSigner` and `slhDsa.getPublicKey`
  compute the public key again from the seeds of the secret key, and compare it with the stored one.
  A corrupted key, or a key made for another account type, is refused before any signature.
- **Randomness.** Each signature draws a new random value (`opt_rand` of FIPS 205), as FIPS 205
  recommends.
- **Strict validation, never repair.**
  - The `accountType` option is required, with no default; an unknown option or value is an error.
  - Exact sizes: secret key 64 bytes, public key 32 bytes or 2 felts, signature 491 felts.
  - Every felt of a key or a signature must be below 2^128, as in the account contract.
  - Off-chain, `slhDsa.verify` gives false for a malformed signature (wrong length, felt not below
    2^128), as the account does; it throws for an invalid public key or invalid options.
- **No secret in the API surface.** The secret key is copied at construction and kept in an ES
  private field. No public method signs an arbitrary hash: `signRaw` is protected.
- **Best-effort wiping.** A refused secret key, the seed copied for the key check, and the secret key
  computed again for the check are wiped.
- **Traceable vendored code.** `src/thirdParty/noble-post-quantum/PATCH.md` records the upstream
  package, the exact diff and the SHA-256 of every vendored file, checked by
  `__tests__/utils/thirdParty/vendor.test.ts`.

## What is NOT covered

- **Standardization.** The `'blake2s'` account type is SLH-DSA-128s, built as the SHA2 instantiation
  of FIPS 205 (category 1), with BLAKE2s in place of SHA-256 and the full 32-byte ADRS. It does not
  conform to FIPS 205, and has no NIST reference data.
- **Side channels.** No constant-time guarantee: noble says that JavaScript gives none.
- **Guaranteed memory wiping.** Impossible in JavaScript (garbage collector copies, immutable
  strings). Prefer a Uint8Array to a hex string for the secret key.
- **Independent audit of noble.** `@noble/post-quantum` is self-audited only.
- **The account contract.** It is not audited.
- **Single use of an acceptance.** An acceptance of a key change holds no chain id, nonce or expiry,
  as in OpenZeppelin's accounts: the current key must still sign each key change.
- **Availability.** A signature takes about 10 s and blocks the JavaScript thread. In a browser,
  sign in a Web Worker.

# Security of `starknet/slh-dsa`: the SLH-DSA signer

## What is covered

- **A key belongs to one account type.** The constructor of `SlhDsaSigner` and `slhDsa.getPublicKey`
  compute the public key again from the seeds of the secret key, and compare it with the stored one.
  A corrupted key, or a key made for another account type, is refused before any signature.
- **Randomness.**
  - `'blake2s'`: each signature draws a new random value (`opt_rand` of FIPS 205), as FIPS 205
    recommends.
  - `'blake2s-tagged'`: signing is deterministic (`opt_rand` is PK.seed, FIPS 205 section 9.2), as
    the other signers of this scheme do. FIPS 205 (section 9.1) asks that a key serves only one of
    the two variants: so the same key can be used by starknet.js and by these signers.
- **Context (`'blake2s-tagged'`).** Every message is signed with the context
  `STARKNET/ACCOUNT-SIGNATURE/v0` (FIPS 205, section 10.2). A signature that the same key makes with
  another context is refused by the account, and the reverse.
- **Strict validation, never repair.**
  - The `accountType` option is required, with no default; an unknown option or value is an error.
  - Exact sizes: secret key 64 bytes, public key 32 bytes or 2 felts, signature 491 felts.
  - Every felt of a key or a signature must be below 2^128, as in the account contracts.
  - Off-chain, `slhDsa.verify` gives false for a malformed signature (wrong length, felt not below
    2^128), as the account does; it throws for an invalid public key or invalid options.
- **No secret in the API surface.** The secret key is copied at construction and kept in an ES
  private field. No public method signs an arbitrary hash: `signRaw` is protected.
- **Best-effort wiping.** A refused secret key, the seed copied for the key check, and the secret key
  computed again for the check are wiped.
- **Traceable vendored code.** `src/thirdParty/noble-post-quantum/PATCH.md` records the upstream
  package, the exact diff and the SHA-256 of every vendored file, checked by
  `__tests__/utils/thirdParty/vendor.test.ts`.
- **Hash functions checked against reference data.** The hash functions of `'blake2s-tagged'`
  (`taggedBlake2s.ts`) are tested against the outputs of an independent signer written in Rust: each
  function, the keys, and a signature, byte for byte.

## What is NOT covered

- **Standardization.** Both account types are SLH-DSA-128s (category 1), and neither conforms to
  FIPS 205 or has NIST reference data. `'blake2s'` is built as the SHA2 instantiation of FIPS 205,
  with BLAKE2s in place of SHA-256 and the full 32-byte ADRS. `'blake2s-tagged'` is built as the SHAKE
  instantiation, with a tagged BLAKE2s-256 for each hash function and a 20-byte ADRS.
- **Side channels.** No constant-time guarantee: noble says that JavaScript gives none. FIPS 205
  recommends the random variant where side-channel attacks are a concern; `'blake2s-tagged'` signs
  deterministically.
- **Guaranteed memory wiping.** Impossible in JavaScript (garbage collector copies, immutable
  strings). Prefer a Uint8Array to a hex string for the secret key.
- **Independent audit of noble.** `@noble/post-quantum` is self-audited only.
- **The account contracts.** They are not audited.
- **Single use of an acceptance.** An acceptance of a key change holds no chain id, nonce or expiry,
  as in OpenZeppelin's accounts: the current key must still sign each key change.
- **Availability.** A signature takes several seconds and blocks the JavaScript thread. In a browser,
  sign in a Web Worker.

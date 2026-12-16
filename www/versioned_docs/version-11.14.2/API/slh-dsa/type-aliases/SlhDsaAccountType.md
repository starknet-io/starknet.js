# Type Alias: SlhDsaAccountType

> **SlhDsaAccountType** = `"blake2s"` \| `"blake2s-tagged"`

Defined in: [accountType.ts:19](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/accountType.ts#L19)

The SLH-DSA accounts that `starknet/slh-dsa` signs for. The account type fixes the hash function
of the scheme, and the public key is computed with this hash. So the type is part of the key: a
key made for one type is useless for another one.

- `'blake2s'`: the account `SlhDsaBlake2sAccountUpgradeable`, class
  `0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9` (compiled with Cairo
  2.22.0). SLH-DSA-128s, built as the SHA2 instantiation of FIPS 205 (category 1), with BLAKE2s in
  place of SHA-256 and the full 32-byte ADRS. It does not conform to FIPS 205. Public key of 2
  felts, signature of 491 felts. Each signature uses a new random value.
- `'blake2s-tagged'`: the account `SlhBlake2s128sAccountUpgradeable`, class
  `0x77bbf717b8d23178d2e21e9373e05526cc042c762a4421e65fcb9695f2b4c9c` (compiled with Cairo 2.22.0).
  SLH-DSA-128s, built as the SHAKE instantiation of FIPS 205 (category 1), with BLAKE2s-256 in
  place of SHAKE256: each hash function hashes a header with its own tag before its inputs, and
  the ADRS takes 20 bytes. The signed message has the context `STARKNET/ACCOUNT-SIGNATURE/v0`.
  Signing is deterministic (FIPS 205, section 9.2): the same key and message always give the same
  signature. It does not conform to FIPS 205. Public key of 2 felts, signature of 491 felts.

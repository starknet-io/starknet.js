# starknet/falcon

Entry point of `starknet/falcon`: a signer for the Falcon-512 accounts, a post-quantum signature.
Four accounts: `'poseidon'` (built on the Falcon-512 account component of OpenZeppelin Contracts
for Cairo, with a Poseidon hash), the two Falcon-512 accounts of OpenZeppelin (`'oz-hint'`,
`'oz-direct'`), and the S2morrow account (`'s2morrow'`, kept for compatibility). Import it from
`starknet/falcon`, not from `starknet`, and always pass the `accountType`:

```typescript
import { Falcon512Signer, falcon512 } from 'starknet/falcon';
const { secretKey, publicKey } = falcon512.generateKeyPair();
const mySigner = new Falcon512Signer(secretKey, { accountType: 'poseidon' });
const myOzSigner = new Falcon512Signer(secretKey, { accountType: 'oz-hint' });
```

`mlkem` is a post-quantum key exchange between two accounts that store their key
(`get_public_key`): Falcon-512 accounts (`'poseidon'` and OpenZeppelin) and SLH-DSA accounts,
whose signatures `starknet/slh-dsa` checks. It uses ML-KEM-768 (FIPS 203). Alice
publishes an ML-KEM key, signed by her account. Bob sends her a capsule, signed by his account.
Then both have the same secret. See `mlkem.createKey`.

The Falcon code is a copy of `@noble/post-quantum` 0.7.1 (MIT, Paul Miller), with one addition:
signing and verifying a hash point computed outside noble, because the `'poseidon'` and S2morrow
accounts hash the transaction with Poseidon, not with SHAKE256. This addition is proposed to noble in
https://github.com/paulmillr/noble-post-quantum/pull/55. Once noble publishes it,
`starknet/falcon` will use the npm package and drop the copy, with no change to its own API.
The ML-KEM code of `mlkem` is a copy of the same version, with no addition: it moves to the npm
package together with the Falcon code.

Status: Falcon as submitted to Round 3 of the NIST post-quantum standardization, not FN-DSA
(FIPS 206); noble has no independent audit (its author audited version 0.6.1); signing is not
constant-time. Details in the documentation of `Falcon512Signer`.

## Namespaces

- [falcon512](starknet/namespaces/falcon512/index.md)
- [mlkem](starknet/namespaces/mlkem/index.md)

## Classes

- [Falcon512Signer](classes/Falcon512Signer.md)

## Type Aliases

- [Falcon512KeyPair](type-aliases/Falcon512KeyPair.md)
- [Falcon512AccountType](type-aliases/Falcon512AccountType.md)
- [Falcon512Options](type-aliases/Falcon512Options.md)
- [MlKemEncapsulation](type-aliases/MlKemEncapsulation.md)
- [MlKemKey](type-aliases/MlKemKey.md)
- [MlKemSignedCapsule](type-aliases/MlKemSignedCapsule.md)
- [MlKemSignedKey](type-aliases/MlKemSignedKey.md)

# Type Alias: Falcon512AccountType

> **Falcon512AccountType** = `"poseidon"` \| `"s2morrow"` \| `"oz-hint"` \| `"oz-direct"`

Defined in: [accountType.ts:26](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/accountType.ts#L26)

The Falcon-512 accounts that `starknet/falcon` signs for. Each one has its own signature layout:
the signer must use the type of the account class, or the account rejects the signatures.

- `'poseidon'`: `Falcon512PoseidonAccountUpgradeable`, class
  `0x024c8f3dfa5425b4436f859316920f738fdddcc96d42a5c3ed174e084ad20b93` (compiled with Cairo
  2.22.0). It is built on the Falcon-512 account component of OpenZeppelin Contracts for Cairo
  (v4.1.0-rc.0): key change, class upgrade and SNIP-9 V2. Signatures of 61 felts, hashed with
  Poseidon, in the layout of S2morrow. Its constructor calldata is `29`, then the 29 felts of the
  key.
- `'s2morrow'`: the S2morrow account (https://github.com/feltroidprime/s2morrow), class
  `0x37c7626b50ba517835c9556b53bce57cb6633704bb702f8c2f13a44cf151d5`. Signatures of 61 felts,
  hashed with Poseidon; its key cannot change. Kept for compatibility. The default: this default
  will be reviewed in v12.
- `'oz-hint'`: `Falcon512ShakeAccountUpgradeable` of OpenZeppelin Contracts for Cairo
  (v4.1.0-rc.0), class `0x014660ce3739fbde6e33d994cebd6a9fb20e800516b2e1b6c253d4d09baa9ae0`
  (compiled with Cairo 2.21.0). Signatures of 60 felts, with the product s1·h (the hint), which
  makes the on-chain check cheaper.
- `'oz-direct'`: `Falcon512ShakeDirectAccountUpgradeable` of OpenZeppelin Contracts for Cairo
  (v4.1.0-rc.0), class `0x016111958d61eedfa5a950b608997abb4981b548f1862d620cc9247461ddeeb1`
  (compiled with Cairo 2.21.0). Signatures of 31 felts, without the hint.

The two OpenZeppelin accounts store the same key and have the same ABI. A class upgrade from one
to the other keeps the address and the key, but changes the signature layout.

# Type Alias: Falcon512Options

> **Falcon512Options** = `object`

Defined in: [accountType.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/accountType.ts#L29)

Options of `Falcon512Signer`, `falcon512.verify` and `falcon512.verifyMessage`.

## Properties

### accountType?

> `optional` **accountType?**: [`Falcon512AccountType`](Falcon512AccountType.md)

Defined in: [accountType.ts:34](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/accountType.ts#L34)

The type of the account that checks the signatures. Default: `'s2morrow'`. This default will
be reviewed in v12: always pass it.

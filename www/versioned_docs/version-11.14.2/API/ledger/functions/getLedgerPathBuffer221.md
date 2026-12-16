# Function: getLedgerPathBuffer221()

> **getLedgerPathBuffer221**(`accountId`, `applicationName?`): `Uint8Array`

Defined in: [ledger/ledgerSigner221.ts:45](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/ledger/ledgerSigner221.ts#L45)

Format the Ledger wallet path to an Uint8Array
for a Ledger Starknet APP from v2.2.1 to v2.4.3.

EIP2645 path = 2645'/starknet'/application'/0'/accountId'/0

## Parameters

### accountId

`number`

Id of account. < 2**31.

### applicationName?

`string`

utf8 string of application name.

## Returns

`Uint8Array`

an Uint8array of 24 bytes.

## Example

```typescript
import { getLedgerPathBuffer221 } from 'starknet/ledger';
const result = getLedgerPathBuffer221(0);
// result = Uint8Array(24) [
  128,   0,  10,  85, 199, 65, 233, 201,
  171, 206, 231, 219, 128,  0,   0,   0,
  128,   0,   0,   0,   0,  0,   0,   0
]
```

# Type Alias: STRK20\_SHADOW\_ACCOUNT\_INVOKE\_ACTION

> **STRK20\_SHADOW\_ACCOUNT\_INVOKE\_ACTION** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:261

Invokes one or more contract calls through the user's STRK20 shadow account
for a dapp, routed via the shadow account anonymizer. The shadow account is
selected by (dapp_name, nonce); each nonce maps to a distinct, deterministic
shadow account. The proceeds of the calls are settled into the open notes
created by transfer actions with amount "OPEN" in the same transaction, so the
usual rule applies: the number of open notes filled by this action must match
the number of open notes created in the transaction.

## Properties

### type

> **type**: `"shadow_account_invoke"`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:262

***

### dapp\_name

> **dapp\_name**: [`STRK20_DAPP_NAME`](../../../../type-aliases/STRK20_DAPP_NAME.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:264

The dapp that scopes the shadow account

***

### nonce

> **nonce**: [`FELT`](FELT.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:266

The shadow account nonce; each nonce selects a distinct shadow account for this user + dapp

***

### calls

> **calls**: [`Call`](Call.md)[]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:268

The contract calls to execute through the shadow account, in order (min 1).

***

### collect\_policy

> **collect\_policy**: [`STRK20_COLLECT_POLICY`](../../../../type-aliases/STRK20_COLLECT_POLICY.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:273

A single policy applied to every open note this action settles: how much of
the shadow account's balance each note collects.

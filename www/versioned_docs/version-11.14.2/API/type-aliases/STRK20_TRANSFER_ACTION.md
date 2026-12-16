# Type Alias: STRK20\_TRANSFER\_ACTION

> **STRK20\_TRANSFER\_ACTION** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:212

Privately transfers funds inside the privacy pool to another registered user.

## Properties

### type

> **type**: `"transfer"`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:213

***

### token

> **token**: [`ADDRESS`](../Starknet.js-API/namespaces/RPC/type-aliases/ADDRESS.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:214

***

### amount

> **amount**: [`FELT`](../Starknet.js-API/namespaces/RPC/type-aliases/FELT.md) \| `"OPEN"`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:216

FELT amount in the token's smallest unit, or the literal "OPEN" to create a new open note

***

### recipient

> **recipient**: [`ADDRESS`](../Starknet.js-API/namespaces/RPC/type-aliases/ADDRESS.md)

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:217

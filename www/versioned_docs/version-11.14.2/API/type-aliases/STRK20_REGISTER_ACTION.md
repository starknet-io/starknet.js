# Type Alias: STRK20\_REGISTER\_ACTION

> **STRK20\_REGISTER\_ACTION** = `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:188

Registers the active account in the wallet's configured STRK20 privacy pool
on the active chain. Must be the only action in the request. Requests for an
already registered account return INVALID_REQUEST_PAYLOAD.

## Properties

### type

> **type**: `"register"`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:189

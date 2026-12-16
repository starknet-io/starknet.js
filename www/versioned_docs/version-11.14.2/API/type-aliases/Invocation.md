# Type Alias: Invocation

> **Invocation** = [`CallDetails`](CallDetails.md) & `object`

Defined in: [src/types/lib/index.ts:210](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L210)

## Type Declaration

### signature?

> `optional` **signature?**: [`Signature`](Signature.md)

### proofFacts?

> `optional` **proofFacts?**: [`BigNumberish`](BigNumberish.md)[]

Proof facts to include in the transaction (RPC 0.10.1+)

### proof?

> `optional` **proof?**: `string`

Proof for the transaction (RPC 0.10.1+) - base64 encoded string

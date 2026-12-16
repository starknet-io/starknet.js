# Function: encodeProof()

> **encodeProof**(`proof`): `string`

Defined in: [src/utils/stark/index.ts:194](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/stark/index.ts#L194)

Encode proof array to base64 string for RPC 0.10.1+

## Parameters

### proof

`number`[]

Array of proof integers

## Returns

`string`

Base64 encoded proof

## Example

```typescript
const proofArray = [1, 2, 3, 4, 5];
const result = stark.encodeProof(proofArray);
// result = "AQAAAAIAAAADAAAABAAAAAUAAAA="
```

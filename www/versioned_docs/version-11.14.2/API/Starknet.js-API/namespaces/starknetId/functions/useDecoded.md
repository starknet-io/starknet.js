# Function: useDecoded()

> **useDecoded**(`encoded`): `string`

Defined in: [src/utils/starknetId.ts:33](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/starknetId.ts#L33)

Decodes an array of BigInts into a string using the given algorithm.

## Parameters

### encoded

`bigint`[]

The encoded array of BigInts.

## Returns

`string`

The decoded string.

## Example

```typescript
const result = starknetId.useDecoded([3015206943634620n]);
// result = "starknetjs.stark"
```

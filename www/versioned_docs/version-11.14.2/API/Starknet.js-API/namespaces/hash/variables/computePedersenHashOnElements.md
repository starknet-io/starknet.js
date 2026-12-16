# Variable: computePedersenHashOnElements

> `const` **computePedersenHashOnElements**: (`data`) => `string` = `computeHashOnElements`

Defined in: [src/utils/hash/pedersenCore.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/hash/pedersenCore.ts#L29)

Compute Pedersen hash from data

## Parameters

### data

[`BigNumberish`](../../../../type-aliases/BigNumberish.md)[]

Array of data to compute Pedersen hash on

## Returns

`string`

hex-string of Pedersen hash

## Example

```typescript
const result = hash.computeHashOnElements(['0xabc', '0x123', '0xabc123'])
// result = 0x148141e8f7db29d005a0187669a56f0790d7e8c2c5b2d780e4d8b9e436a5521
```

# Function: tuple()

> **tuple**(...`args`): `Record`\<`number`, [`BigNumberish`](../../../../type-aliases/BigNumberish.md) \| `object` \| `boolean`\>

Defined in: [src/utils/calldata/cairo.ts:291](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/cairo.ts#L291)

Create unnamed tuple Cairo type (helper same as common struct type)

## Parameters

### args

...(`boolean` \| `object` \| [`BigNumberish`](../../../../type-aliases/BigNumberish.md))[]

## Returns

`Record`\<`number`, [`BigNumberish`](../../../../type-aliases/BigNumberish.md) \| `object` \| `boolean`\>

## Example

```typescript
tuple(1, '0x101', 16);
```

# Function: getSelector()

> **getSelector**(`value`): `string`

Defined in: [src/utils/hash/selector.ts:100](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/hash/selector.ts#L100)

Calculate the hex-string selector from an abi function name, or from any representation of a number

The result has the form that a node expects for a felt: it starts with `0x`,
its letters are lowercase, and it has no leading zero.
For example, `'0X1F'` and `'0x001f'` both give `'0x1f'`.

## Parameters

### value

[`BigNumberish`](../../../../type-aliases/BigNumberish.md)

ascii-string | hex-string | dec-string | number | BigInt

## Returns

`string`

hex-string selector

## Throws

when `value` is `'0x'`, which has no digit

## Example

```typescript
const selector1: string = getSelector("myFunction");
// selector1 = "0xc14cfe23f3fa7ce7b1f8db7d7682305b1692293f71a61cc06637f0d8d8b6c8"

const selector2: string = getSelector("0X00123ABC");
// selector2 = "0x123abc"

const selector3: string = getSelector("123456");
// selector3 = "0x1e240"

const selector4: string = getSelector(123456n);
// selector4 = "0x1e240"

const selector5: string = getSelector("0x");
// throws Error: Invalid input: '0x' holds no hexadecimal digit
```

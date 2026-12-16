# Function: getHexString()

> **getHexString**(`str`): `string`

Defined in: [src/utils/num.ts:299](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L299)

Convert a hex-string, or a string of decimal digits, to a hex-string

The result has the form that a node expects for a felt: it starts with `0x`,
its letters are lowercase, and it has no leading zero.
For example, `'0X1F'` and `'0x001f'` both give `'0x1f'`.

## Parameters

### str

`string`

the string to convert, like `'123'` or `'0X7B'`

## Returns

`string`

the hex-string

## Throws

when `str` is `'0x'`, which has no digit

## Throws

when `str` is not a hex-string and not a string of decimal digits

## Example

```typescript
const result = getHexString("123");
// result = "0x7b"

const result2 = getHexString("0X001F");
// result2 = "0x1f"

const result3 = getHexString("Hello");
// throws Error: Hello needs to be a hex-string or whole-number-string

const result4 = getHexString("0x");
// throws Error: Invalid input: '0x' holds no hexadecimal digit
```

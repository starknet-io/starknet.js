# Variable: toHexString

> `const` **toHexString**: (`value`) => `string` = `toHex`

Defined in: [src/utils/num.ts:97](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L97)

Alias of ToHex

Convert BigNumberish to hex-string

A negative value is refused: a hex-string has no sign, and `'0x-5'` is not one.

## Parameters

### value

[`BigNumberish`](../../../../type-aliases/BigNumberish.md)

value to convert

## Returns

`string`

converted number in hex-string format

## Throws

when the value is negative, or cannot be read by [toBigInt](../functions/toBigInt.md)

## Example

```typescript
toHex(100); // '0x64'
toHex('200'); // '0xc8'
toHex('0x00023AB'); // '0x23ab'
toHex(-5); // throws Error('Invalid input: -5 is negative, a hex-string cannot hold a sign')
```

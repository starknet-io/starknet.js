# Function: toBigInt()

> **toBigInt**(`value`): `bigint`

Defined in: [src/utils/num.ts:49](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L49)

Convert BigNumberish to bigint

`'0x'`, which holds no digit, is refused with its own message rather than with `BigInt`'s.

## Parameters

### value

[`BigNumberish`](../../../../type-aliases/BigNumberish.md)

value to convert

## Returns

`bigint`

converted value

## Throws

when the value is `'0x'`, or anything else `BigInt` cannot read

## Example

```typescript
const str = '123';
const result = toBigInt(str);
// result = 123n
toBigInt('0x');
// throws Error("Invalid input: '0x' holds no hexadecimal digit")
```

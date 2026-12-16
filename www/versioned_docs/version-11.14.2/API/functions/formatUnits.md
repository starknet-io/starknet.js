# Function: formatUnits()

> **formatUnits**(`value`, `decimals`, `tokenName?`): `string`

Defined in: [src/utils/units.ts:222](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/units.ts#L222)

Write an amount given in the smallest unit of a token as a decimal amount of the token.
With 6 decimals, 1500000n gives '1.5'. The result has no zero at the end, and no dot when it
has no decimals.

## Parameters

### value

[`BigNumberish`](../type-aliases/BigNumberish.md)

amount in the smallest unit of the token: a bigint (as a contract
call returns it), a hex text (as a node returns it), a decimal text or a number

### decimals

[`BigNumberish`](../type-aliases/BigNumberish.md)

number of decimals of the token: an integer from 0 to 255

### tokenName?

`string`

name of the token, written in the error messages

## Returns

`string`

the decimal amount

## Throws

if `value` is an empty string, or is not a number, a bigint or a string

## Throws

if `value` is a text that `BigInt` cannot read, such as '1.5'

## Throws

if `decimals` is not an integer from 0 to 255, or if `tokenName` is empty

## Example

```typescript
formatUnits(1500000n, 6); // '1.5'
formatUnits('0x2710', 6); // '0.01'
formatUnits(-1500000n, 6, 'USDC'); // '-1.5'
formatUnits(10n ** 18n, 18); // '1'
```

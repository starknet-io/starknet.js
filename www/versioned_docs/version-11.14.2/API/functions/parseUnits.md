# Function: parseUnits()

> **parseUnits**(`value`, `decimals`, `tokenName?`): `bigint`

Defined in: [src/utils/units.ts:194](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/units.ts#L194)

Convert a decimal amount of a token, written as text, into an integer in the smallest unit
of the token. With 6 decimals, '1.5' gives 1500000n.

Only text is accepted, on purpose:
- an amount read on-chain is already in the smallest unit of the token: a bigint from a
  contract call, or a hex text from a node. Passed here by mistake, it would be multiplied
  by 10^decimals, without an error. To display such an amount, use `formatUnits`.
- a JavaScript number can be inexact: `0.1 + 0.2` is `0.30000000000000004`.

## Parameters

### value

`string`

decimal amount: an optional minus sign, then digits with at most one
dot ('1', '-1.5', '.5', '1.')

### decimals

[`BigNumberish`](../type-aliases/BigNumberish.md)

number of decimals of the token: an integer from 0 to 255

### tokenName?

`string`

name of the token, written in the error messages

## Returns

`bigint`

the amount in the smallest unit of the token

## Throws

if `value` is not a decimal amount, or has more than `decimals` decimals,
not counting zeros at the end

## Throws

if `decimals` is not an integer from 0 to 255, or if `tokenName` is empty

## Example

```typescript
parseUnits('1.5', 6); // 1500000n
parseUnits('-0.25', 6); // -250000n
parseUnits('1.1234567', 6, 'USDC');
// throws Error("'1.1234567' USDC has more than 6 decimals")
```

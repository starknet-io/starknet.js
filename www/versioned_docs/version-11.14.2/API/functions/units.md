# Function: units()

> **units**(`amount`, `symbol?`): `string`

Defined in: [src/utils/units.ts:154](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/units.ts#L154)

Convert strk to fri or fri to strk. Negative amounts are accepted in both directions.
For another token, use `parseUnits` and `formatUnits`.

## Parameters

### amount

`string` \| `bigint`

amount to convert, in the unit given by `symbol`

### symbol?

`"fri"` \| `"strk"` = `'fri'`

unit of `amount`: 'fri' (default) gives strk, 'strk' gives fri

## Returns

`string`

## Throws

if a strk amount is not a bigint, a hex string or a decimal string
(an optional minus sign, then digits with at most one dot)

## Throws

if a strk amount has more than 18 decimals, not counting zeros at the end
(1 strk = 10^18 fri)

## Throws

if a fri amount is an empty string

## Example

```typescript
units(1000n, 'fri') // '0.000000000000001' strk
units('1', 'strk') // '1000000000000000000' fri
units(-1n, 'fri') // '-0.000000000000000001' strk
```

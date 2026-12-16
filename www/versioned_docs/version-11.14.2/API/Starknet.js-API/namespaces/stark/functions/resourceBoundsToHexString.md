# Function: resourceBoundsToHexString()

> **resourceBoundsToHexString**(`resourceBoundsBN`): `object`

Defined in: [src/utils/stark/index.ts:586](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/stark/index.ts#L586)

Converts ResourceBoundsBN (with bigint values) to ResourceBounds (with string values)

## Parameters

### resourceBoundsBN

[`ResourceBoundsBN`](../../../../type-aliases/ResourceBoundsBN.md)

The resource bounds with bigint values

## Returns

`object`

The resource bounds with hex string values

### l1\_gas

> **l1\_gas**: `object`

#### l1\_gas.max\_amount

> **max\_amount**: `string`

#### l1\_gas.max\_price\_per\_unit

> **max\_price\_per\_unit**: `string`

### l1\_data\_gas

> **l1\_data\_gas**: `object`

#### l1\_data\_gas.max\_amount

> **max\_amount**: `string`

#### l1\_data\_gas.max\_price\_per\_unit

> **max\_price\_per\_unit**: `string`

### l2\_gas

> **l2\_gas**: `object`

#### l2\_gas.max\_amount

> **max\_amount**: `string`

#### l2\_gas.max\_price\_per\_unit

> **max\_price\_per\_unit**: `string`

## Example

```typescript
const resourceBoundsBN = {
  l1_gas: { max_amount: 1000n, max_price_per_unit: 100n },
  l2_gas: { max_amount: 2000n, max_price_per_unit: 200n },
  l1_data_gas: { max_amount: 500n, max_price_per_unit: 50n }
};
const result = stark.resourceBoundsToHexString(resourceBoundsBN);
// result = {
//   l1_gas: { max_amount: '0x3e8', max_price_per_unit: '0x64' },
//   l2_gas: { max_amount: '0x7d0', max_price_per_unit: '0xc8' },
//   l1_data_gas: { max_amount: '0x1f4', max_price_per_unit: '0x32' }
// }
```

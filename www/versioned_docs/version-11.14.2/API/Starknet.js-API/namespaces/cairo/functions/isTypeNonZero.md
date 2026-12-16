# Function: isTypeNonZero()

> **isTypeNonZero**(`type`): `boolean`

Defined in: [src/utils/calldata/cairo.ts:207](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/cairo.ts#L207)

Checks if the given type is a NonZero type.

## Parameters

### type

`string`

The type to check.

## Returns

`boolean`

`true` if the type is NonZero type, `false` otherwise.

## Example

```typescript
const result = cairo.isTypeNonZero("core::zeroable::NonZero::<u8>");
//result = true
```

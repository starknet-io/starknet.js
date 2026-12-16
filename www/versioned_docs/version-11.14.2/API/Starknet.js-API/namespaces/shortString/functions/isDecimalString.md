# Function: isDecimalString()

> **isDecimalString**(`str`): `boolean`

Defined in: [src/utils/shortString.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/shortString.ts#L48)

Test if string contains only numbers (string can be converted to decimal integer number)

## Parameters

### str

`string`

the string to test.

## Returns

`boolean`

Returns true if the string contains only numbers, otherwise false.

## Example

```typescript
const result = shortString.isDecimalString("12345");
// result = true
const result = shortString.isDecimalString("12a45");
// result = false
```

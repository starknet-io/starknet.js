# Function: getDecimalString()

> **getDecimalString**(`str`): `string`

Defined in: [src/utils/num.ts:264](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L264)

Convert string to decimal string

## Parameters

### str

`string`

string to convert

## Returns

`string`

converted string in decimal format

## Throws

str needs to be a number string in hex or whole number format

## Example

```typescript
const result = getDecimalString("0x1a");
// result = "26"

const result2 = getDecimalString("Hello");
// throws Error: "Hello needs to be a hex-string or whole-number-string"
```

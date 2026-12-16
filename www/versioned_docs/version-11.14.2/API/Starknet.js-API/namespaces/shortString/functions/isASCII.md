# Function: isASCII()

> **isASCII**(`str`): `boolean`

Defined in: [src/utils/shortString.ts:17](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/shortString.ts#L17)

Test if string contains only ASCII characters (string can be ascii text)

## Parameters

### str

`string`

The string to test

## Returns

`boolean`

Returns true if the string contains only ASCII characters, otherwise false

## Example

```typescript
const result = shortString.isASCII("Hello, world!");
// result = true
const result = shortString.isASCII("Hello, 世界!");
// result = false
```

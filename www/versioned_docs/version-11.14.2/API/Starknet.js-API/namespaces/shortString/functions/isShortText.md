# Function: isShortText()

> **isShortText**(`val`): `boolean`

Defined in: [src/utils/shortString.ts:78](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/shortString.ts#L78)

Test if value is short text

## Parameters

### val

`any`

The item to test

## Returns

`boolean`

Returns true if the value is a short text (string has less or equal 31 characters), otherwise false

## Example

```typescript
const result = shortString.isShortText("Hello, world!");
// result = true
```

# Function: isStringWholeNumber()

> **isStringWholeNumber**(`str`): `boolean`

Defined in: [src/utils/num.ts:245](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L245)

Test if string is a whole number (0, 1, 2, 3...)

## Parameters

### str

`string`

string to test

## Returns

`boolean`

: true if string is a whole number, false otherwise

## Example

```typescript
isStringWholeNumber('100'); // true
isStringWholeNumber('10.0'); // false
isStringWholeNumber('test'); // false
```

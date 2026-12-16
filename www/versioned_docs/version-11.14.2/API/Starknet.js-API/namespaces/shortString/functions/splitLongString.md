# Function: splitLongString()

> **splitLongString**(`longStr`): `string`[]

Defined in: [src/utils/shortString.ts:102](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/shortString.ts#L102)

Split long text (string greater than 31 characters) into short strings (string lesser or equal 31 characters)

## Parameters

### longStr

`string`

the long text (string greater than 31 characters) to split

## Returns

`string`[]

an array of short strings (string lesser or equal 31 characters).

## Example

```typescript
const result = shortString.splitLongString("Hello, world! we just testing splitLongString function.");
// result = [ 'Hello, world! we just testing s', 'plitLongString function.' ]
```

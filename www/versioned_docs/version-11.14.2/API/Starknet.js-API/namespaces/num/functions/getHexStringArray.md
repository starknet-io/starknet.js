# Function: getHexStringArray()

> **getHexStringArray**(`array`): `string`[]

Defined in: [src/utils/num.ts:322](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L322)

Convert string array to hex-string array

## Parameters

### array

`string`[]

array of string elements

## Returns

`string`[]

array of converted elements in hex-string format

## Example

```typescript
const data = ['100', '200', '0xaa'];
const result = getHexStringArray(data);
// result = ['0x64', '0xc8', '0xaa']
```

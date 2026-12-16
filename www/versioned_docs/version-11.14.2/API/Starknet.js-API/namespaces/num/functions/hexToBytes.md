# Function: hexToBytes()

> **hexToBytes**(`str`): `Uint8Array`

Defined in: [src/utils/num.ts:362](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L362)

Convert hex-string to an array of Bytes (Uint8Array)

## Parameters

### str

`string`

hex-string

## Returns

`Uint8Array`

array containing the converted elements

## Throws

str must be a hex-string

## See

[encode.buf2hex](../../encode/functions/buf2hex.md) Does the inverse conversion: `Uint8Array` to hex-string.

## Example

```typescript
let result;

result = hexToBytes('0x64');
// result = [100]

result = hexToBytes('test');
// throws Error: test needs to be a hex-string
```

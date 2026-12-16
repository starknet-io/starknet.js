# Function: atobUniversal()

> **atobUniversal**(`a`): `Uint8Array`

Defined in: [src/utils/encode.ts:75](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/encode.ts#L75)

Convert string to array buffer (browser and node compatible)

## Parameters

### a

`string`

The Base64 encoded string to convert.

## Returns

`Uint8Array`

The decoded Uint8Array.

## Example

```typescript
const base64String = 'SGVsbG8='; // 'Hello' in Base64
const result = encode.atobUniversal(base64String);
// result = Uint8Array(5) [ 72, 101, 108, 108, 111 ]
```

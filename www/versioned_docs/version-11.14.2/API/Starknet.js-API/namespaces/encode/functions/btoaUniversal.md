# Function: btoaUniversal()

> **btoaUniversal**(`b`): `string`

Defined in: [src/utils/encode.ts:92](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/encode.ts#L92)

Convert array buffer to string (browser and node compatible)

## Parameters

### b

`ArrayBuffer`

The Array buffer.

## Returns

`string`

The Base64 encoded string.

## Example

```typescript
const buffer = new Uint8Array([72, 101, 108, 108, 111]); // Array with ASCII values for 'Hello'
const result = encode.btoaUniversal(buffer);
// result = "SGVsbG8="
```

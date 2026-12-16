# Function: buf2hex()

> **buf2hex**(`buffer`): `string`

Defined in: [src/utils/encode.ts:110](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/encode.ts#L110)

Convert array buffer to hex-string

## Parameters

### buffer

`Uint8Array`

The encoded Uint8Array.

## Returns

`string`

The hex-string

## See

[num.hexToBytes](../../num/functions/hexToBytes.md) Does the inverse conversion: hex-string to `Uint8Array`.

## Example

```typescript
const buffer = new Uint8Array([72, 101, 108, 108, 111]); // Array with ASCII values for 'Hello'
const result = encode.buf2hex(buffer);
// result = "48656c6c6f"
```

# Function: signatureToHexArray()

> **signatureToHexArray**(`sig?`): [`ArraySignatureType`](../../../../type-aliases/ArraySignatureType.md)

Defined in: [src/utils/stark/index.ts:271](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/stark/index.ts#L271)

Format Signature to hex string array

## Parameters

### sig?

[`Signature`](../../../../type-aliases/Signature.md)

## Returns

[`ArraySignatureType`](../../../../type-aliases/ArraySignatureType.md)

Custom hex string array

## Throws

if sig not defined, or wrong format

## Example

```typescript
const signature = ec.starkCurve.sign("0x12de34", "0x3487123eac");
const result = stark.signatureToHexArray(signature);
// result = ['0xba8eecee2d69c417e8c6a20cf331c821f716b58ba9e47166c7476afdb38997',
//  '0x69ef7438c94104839a6e2aa2385482a77399d2f46e894ae4f50ab6d69239d1c']
```

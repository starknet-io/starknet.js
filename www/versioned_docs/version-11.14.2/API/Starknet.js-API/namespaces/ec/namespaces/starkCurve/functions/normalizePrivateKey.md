# Function: normalizePrivateKey()

> **normalizePrivateKey**(`privKey`): `string`

Defined in: node\_modules/@scure/starknet/index.d.ts:37

Normalizes a Stark private key into a 32-byte lowercase hex string without `0x`.

## Parameters

### privKey

`TArg`\<`Hex`\>

private key as bytes or hex

## Returns

`string`

Zero-padded private key hex.
Assumes `privKey` encodes at most 32 bytes.
Longer inputs are preserved here and rejected later by curve operations.

## Example

Normalize a short hex string into the canonical 32-byte Stark private key form.
```ts
normalizePrivateKey('1');
```

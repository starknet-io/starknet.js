# Function: grindKey()

> **grindKey**(`seed`): `string`

Defined in: node\_modules/@scure/starknet/index.d.ts:141

Derives a Stark private key from arbitrary seed material with rejection sampling.

## Parameters

### seed

`TArg`\<`Hex`\>

seed bytes or hex

## Returns

`string`

Hex private key suitable for Stark signatures.
Returns lowercase hex without `0x` or left padding; callers that need the canonical 32-byte form
should normalize it separately.

## Throws

If rejection sampling does not find a valid Stark private key within the retry limit. Error

## Example

Grind arbitrary seed material into a Stark private key.
```ts
grindKey('01');
```

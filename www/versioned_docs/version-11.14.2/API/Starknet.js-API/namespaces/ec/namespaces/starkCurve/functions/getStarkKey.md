# Function: getStarkKey()

> **getStarkKey**(`privateKey`): `string`

Defined in: node\_modules/@scure/starknet/index.d.ts:153

Derives the Stark key x-coordinate for a private key.

## Parameters

### privateKey

`TArg`\<`Hex`\>

private key as bytes or hex

## Returns

`string`

Stark key hex string with `0x` prefix.
Returns only the canonical unpadded x-coordinate string, not the SEC 1 compressed point bytes.

## Example

Extract the Stark public key x-coordinate as a hex string.
```ts
getStarkKey('1');
```

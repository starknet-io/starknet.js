# Function: ethSigToPrivate()

> **ethSigToPrivate**(`signature`): `string`

Defined in: node\_modules/@scure/starknet/index.d.ts:171

Turns a 65-byte Ethereum signature into a Stark private key.

## Parameters

### signature

`string`

Ethereum signature hex with `0x` prefix

## Returns

`string`

Stark private key hex.
Uses the signature's 32-byte `r` component as the grinding seed.

## Throws

If grinding the Ethereum signature fails to produce a Stark private key within the retry limit. Error

## Throws

On wrong Ethereum signature type. TypeError

## Throws

On wrong Ethereum signature length. RangeError

## Example

Convert an Ethereum signature into deterministic Stark key material.
```ts
ethSigToPrivate(
  '0x21fbf0696d5e0aa2ef41a2b4ffb623bcaf070461d61cf7251c74161f82fec3a43' +
    '70854bc0a34b3ab487c1bc021cd318c734c51ae29374f2beb0e6f2dd49b4bf41c'
);
```

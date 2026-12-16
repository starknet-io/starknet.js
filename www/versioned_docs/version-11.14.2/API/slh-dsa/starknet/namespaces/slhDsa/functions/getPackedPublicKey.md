# Function: getPackedPublicKey()

> **getPackedPublicKey**(`publicKey`): `string`[]

Defined in: [keys.ts:99](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/keys.ts#L99)

The 2 felts of a public key, in the form the account stores it: PK.seed, then PK.root, each one a
little-endian integer of 16 bytes. The constructor calldata of the account is `2`, then these 2
felts.

## Parameters

### publicKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

the public key, 32 bytes, as a Uint8Array or a hex string

## Returns

`string`[]

the 2 felts, as hex strings

## Throws

when the public key does not have 32 bytes

## Example

```typescript
const { publicKey } = slhDsa.generateKeyPair({ accountType: 'blake2s' });
const result = slhDsa.getPackedPublicKey(publicKey);
// result = ['0x…', '0x…'] (PK.seed, then PK.root)
```

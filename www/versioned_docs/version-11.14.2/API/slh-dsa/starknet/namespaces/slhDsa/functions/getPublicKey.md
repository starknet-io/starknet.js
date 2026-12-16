# Function: getPublicKey()

> **getPublicKey**(`secretKey`, `options`): `Uint8Array`

Defined in: [keys.ts:75](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/keys.ts#L75)

Checks a secret key fully, and returns its public key. Takes about 1 s.

## Parameters

### secretKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

the secret key, 64 bytes, as a Uint8Array or a hex string

### options

[`SlhDsaOptions`](../../../../type-aliases/SlhDsaOptions.md)

`accountType`: the type of the account that uses the key

## Returns

`Uint8Array`

the public key, 32 bytes

## Throws

when the options are invalid, or the secret key has a wrong length or does not
match the account type

## Example

```typescript
const { secretKey, publicKey } = slhDsa.generateKeyPair({ accountType: 'blake2s' });
const result = slhDsa.getPublicKey(secretKey, { accountType: 'blake2s' });
// result = publicKey (the same 32 bytes)
```

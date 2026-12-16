# Function: generateKeyPair()

> **generateKeyPair**(`options`): [`SlhDsaKeyPair`](../../../../type-aliases/SlhDsaKeyPair.md)

Defined in: [keys.ts:22](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/keys.ts#L22)

Creates a new key pair for an account type, from 48 random bytes. Takes about 1 s.

## Parameters

### options

[`SlhDsaOptions`](../../../../type-aliases/SlhDsaOptions.md)

`accountType`: the type of the account that will use the key

## Returns

[`SlhDsaKeyPair`](../../../../type-aliases/SlhDsaKeyPair.md)

the secret key (64 bytes) and the public key (32 bytes)

## Throws

when the options are invalid

## Example

```typescript
const result = slhDsa.generateKeyPair({ accountType: 'blake2s' });
// result = { secretKey: Uint8Array(64) [...], publicKey: Uint8Array(32) [...] }
```

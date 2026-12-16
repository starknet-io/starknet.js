# Function: getPublicKey()

> **getPublicKey**(`secretKey`): `Uint8Array`

Defined in: [s2morrow/keys.ts:502](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/s2morrow/keys.ts#L502)

Public key h = g / f mod q of a validated secret key (NIST format).

## Parameters

### secretKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

the NIST secret key (1281 bytes), or its hex string

## Returns

`Uint8Array`

the NIST public key (897 bytes)

## Throws

when the secret key is invalid

## Example

```typescript
const { secretKey, publicKey } = falcon512.generateKeyPair();
const result = falcon512.getPublicKey(secretKey);
// result = Uint8Array(897) [9, …] (the same bytes as publicKey)
```

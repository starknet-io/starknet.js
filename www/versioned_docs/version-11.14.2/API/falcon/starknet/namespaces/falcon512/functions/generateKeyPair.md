# Function: generateKeyPair()

> **generateKeyPair**(`seed?`): [`Falcon512KeyPair`](../../../../type-aliases/Falcon512KeyPair.md)

Defined in: [s2morrow/keys.ts:483](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/s2morrow/keys.ts#L483)

New key pair (NIST formats). The optional seed must be 48 bytes from a CSPRNG.

## Parameters

### seed?

`Uint8Array`\<`ArrayBufferLike`\>

48 random bytes; by default, drawn by the engine

## Returns

[`Falcon512KeyPair`](../../../../type-aliases/Falcon512KeyPair.md)

the secret key (1281 bytes) and the public key (897 bytes)

## Throws

when the seed is not 48 bytes

## Example

```typescript
const result = falcon512.generateKeyPair();
// result = { secretKey: Uint8Array(1281) [89, …], publicKey: Uint8Array(897) [9, …] }
// A new random key at each call; 89 (0x59) and 9 (0x09) are the headers of the two formats.
```

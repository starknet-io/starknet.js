# Function: decapsulate()

> **decapsulate**(`provider`, `signedCapsule`, `keyOwnerAddress`, `seed`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [mlkem/exchange.ts:214](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/exchange.ts#L214)

Step 3, for Alice: checks the signed capsule of Bob, then opens the capsule. Alice gets the same
shared secret as Bob.
The function refuses the capsule when the account of Bob did not sign it with a post-quantum
signature (see `checkSignature`). A capsule made for another key or for another account is
refused too: the signature of Bob does not match.
Bob signed the timestamp, so it is the time that Bob gave. To refuse an old capsule, or a
capsule received twice, is the job of the application.

## Parameters

### provider

`ProviderInterface`

the provider of the chain of the exchange

### signedCapsule

[`MlKemSignedCapsule`](../../../../type-aliases/MlKemSignedCapsule.md)

what Bob sent

### keyOwnerAddress

`BigNumberish`

the address of the account of Alice, who owns the key

### seed

`Uint8Array`

the seed that `createKey` gave to Alice (64 bytes)

## Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

the shared secret (32 bytes), the same as the one of Bob

## Throws

when the capsule or the seed has a wrong size, or when the signature of Bob is
not valid

## Example

```typescript
const sharedSecret = await mlkem.decapsulate(
  myProvider,
  signedCapsule,
  aliceAccount.address,
  aliceKey.seed
);
// sharedSecret = bobSide.sharedSecret (32 bytes)
```

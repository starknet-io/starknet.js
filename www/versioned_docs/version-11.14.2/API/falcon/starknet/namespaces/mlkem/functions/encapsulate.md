# Function: encapsulate()

> **encapsulate**(`provider`, `signedKey`, `senderAddress`): `Promise`\<[`MlKemEncapsulation`](../../../../type-aliases/MlKemEncapsulation.md)\>

Defined in: [mlkem/exchange.ts:150](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/exchange.ts#L150)

Step 2, for Bob: checks the signed key of Alice, then creates the shared secret and a capsule.
Bob keeps the shared secret. He signs the message with his account (`signMessage`). Then he
sends the capsule, the timestamp and the signature to Alice (see `MlKemSignedCapsule`).
The function refuses the key when it has expired, or when the account of Alice did not sign it
with a post-quantum signature (see `checkSignature`).

## Parameters

### provider

`ProviderInterface`

the provider of the chain of the exchange

### signedKey

[`MlKemSignedKey`](../../../../type-aliases/MlKemSignedKey.md)

what Alice published

### senderAddress

`BigNumberish`

the address of the account of Bob, who makes the capsule
and sends it

## Returns

`Promise`\<[`MlKemEncapsulation`](../../../../type-aliases/MlKemEncapsulation.md)\>

the shared secret, the capsule, the timestamp and the
message to sign

## Throws

when the key has a wrong size or has expired, or when the signature of Alice is
not valid

## Example

```typescript
const bobSide = await mlkem.encapsulate(myProvider, signedKey, bobAccount.address);
const signature = await bobAccount.signMessage(bobSide.typedData);
const signedCapsule = {
  senderAddress: bobAccount.address,
  capsule: bobSide.capsule,
  timestamp: bobSide.timestamp,
  signature,
};
// Bob keeps bobSide.sharedSecret (32 bytes) secret, and sends signedCapsule to Alice.
```

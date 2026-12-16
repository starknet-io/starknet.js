# Function: createKey()

> **createKey**(`chainId`, `validUntil`): [`MlKemKey`](../../../../type-aliases/MlKemKey.md)

Defined in: [mlkem/exchange.ts:108](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/exchange.ts#L108)

Step 1, for Alice: creates a new ML-KEM-768 key, and the message that links it to her account.
Alice keeps the seed secret. She signs the message with her account (`signMessage`). Then she
publishes her public key, its end of validity and the signature (see `MlKemSignedKey`).
A wallet can sign the message: it needs nothing new. The seed stays in the dapp.

## Parameters

### chainId

`string`

the chain id, as `provider.getChainId()` returns it

### validUntil

`number`

the end of validity of the key, in seconds since 1970-01-01 (UTC).
It must be in the future

## Returns

[`MlKemKey`](../../../../type-aliases/MlKemKey.md)

the seed, the public key and the message to sign

## Throws

when the chain id is empty, or when validUntil is not a time in seconds in the
future

## Example

```typescript
const chainId = await myProvider.getChainId();
const validUntil = Math.floor(Date.now() / 1000) + 30 * 24 * 3600; // in 30 days
const aliceKey = mlkem.createKey(chainId, validUntil);
const signature = await aliceAccount.signMessage(aliceKey.typedData);
const signedKey = {
  keyOwnerAddress: aliceAccount.address,
  publicKey: aliceKey.publicKey,
  validUntil,
  signature,
};
// Alice keeps aliceKey.seed (64 bytes) secret, and publishes signedKey.
```

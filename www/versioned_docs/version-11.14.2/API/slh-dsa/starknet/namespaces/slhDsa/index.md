# slhDsa

Functions for the keys and the signatures of SLH-DSA: create a key pair, check a secret key, get
the 2 felts of a public key, and verify a signature or a SNIP-12 message off-chain. To sign, use
`SlhDsaSigner`. The `accountType` option is always required: the key depends on it.

```typescript
const options = { accountType: 'blake2s' } as const;
const { secretKey, publicKey } = slhDsa.generateKeyPair(options);
const signer = new SlhDsaSigner(secretKey, options);
const signature = await signer.signMessage(myTypedData, accountAddress);
const isValid = slhDsa.verifyMessage(myTypedData, signature, publicKey, accountAddress, options);
// isValid = true
```

## Functions

- [generateKeyPair](functions/generateKeyPair.md)
- [getPackedPublicKey](functions/getPackedPublicKey.md)
- [getPublicKey](functions/getPublicKey.md)
- [verify](functions/verify.md)
- [verifyMessage](functions/verifyMessage.md)

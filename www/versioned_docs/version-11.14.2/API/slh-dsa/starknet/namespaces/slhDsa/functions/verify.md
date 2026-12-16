# Function: verify()

> **verify**(`signature`, `msgHash`, `publicKey`, `options`): `boolean`

Defined in: [verify.ts:81](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/verify.ts#L81)

Checks off-chain a signature of a hash, as the account does on-chain.

## Parameters

### signature

`Signature`

the signature: 491 felts

### msgHash

`BigNumberish`

the signed hash, a felt252

### publicKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\> \| readonly `BigNumberish`[]

the public key: 32 bytes, a hex string, or
the 2 felts stored by the account (`get_public_key` gives `[2, PK.seed, PK.root]`: pass the last 2)

### options

[`SlhDsaOptions`](../../../../type-aliases/SlhDsaOptions.md)

`accountType`: the type of the account

## Returns

`boolean`

true when the signature is valid. A signature that is not 491 felts below
2^128, or a hash that is not a felt252, gives false

## Throws

when the options or the public key are invalid

## Example

```typescript
const options = { accountType: 'blake2s' } as const;
const { secretKey, publicKey } = slhDsa.generateKeyPair(options);
const signer = new SlhDsaSigner(secretKey, options);
const signature = await signer.signMessage(myTypedData, accountAddress);
const msgHash = typedData.getMessageHash(myTypedData, accountAddress);
const result = slhDsa.verify(signature, msgHash, publicKey, options);
// result = true
```

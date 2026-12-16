# Function: verify()

> **verify**(`signature`, `msgHash`, `fullPublicKey`, `options?`): `boolean`

Defined in: [verify.ts:91](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/verify.ts#L91)

Low-level verification, same shape as `ec.starkCurve.verify(signature, msgHash, fullPublicKey)`.

## Parameters

### signature

`Signature`

the felts of a Falcon-512 signature: 61 (`'poseidon'`,
`'s2morrow'`), 60 (`'oz-hint'`) or 31 (`'oz-direct'`)

### msgHash

`BigNumberish`

the signed hash (a transaction hash, or the hash of a SNIP-12
message)

### fullPublicKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\> \| readonly `BigNumberish`[]

the public key: the NIST Falcon-512
key (897 bytes, as returned by `getPubKey()`), or the 29 felts of the packed key (as returned by
`getPackedPublicKey()`, or by `get_public_key` of a `'poseidon'` or OpenZeppelin account)

### options?

[`Falcon512Options`](../../../../type-aliases/Falcon512Options.md)

`accountType`: the signature layout to check, `'poseidon'`,
`'s2morrow'` (the default, which will be reviewed in v12), `'oz-hint'` or `'oz-direct'`

## Returns

`boolean`

true for a valid signature of msgHash in this layout; false for an invalid or
malformed signature, a signature in another layout, or a malformed hash

## Throws

when the public key or an option is invalid

## Example

```typescript
const options = { accountType: 'poseidon' } as const;
const { secretKey, publicKey } = falcon512.generateKeyPair();
const mySigner = new Falcon512Signer(secretKey, options);
const signature = await mySigner.signMessage(myTypedData, accountAddress);
const msgHash = typedData.getMessageHash(myTypedData, accountAddress);
const result = falcon512.verify(signature, msgHash, publicKey, options);
// result = true
const result2 = falcon512.verify(signature, '0x1234', publicKey, options);
// result2 = false
const myOzSigner = new Falcon512Signer(secretKey, { accountType: 'oz-hint' });
const ozSignature = await myOzSigner.signMessage(myTypedData, accountAddress);
const result3 = falcon512.verify(ozSignature, msgHash, myOzSigner.getPackedPublicKey(), {
  accountType: 'oz-hint',
});
// result3 = true
falcon512.verify(signature, msgHash, '0x1234');
// throws Error("Falcon512: public key must have 1794 hex digits, got 4")
```

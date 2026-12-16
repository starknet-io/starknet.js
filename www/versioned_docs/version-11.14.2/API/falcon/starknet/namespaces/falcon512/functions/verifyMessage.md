# Function: verifyMessage()

## Call Signature

> **verifyMessage**(`message`, `signature`, `fullPublicKey`, `accountAddress`, `options?`): `boolean`

Defined in: [verify.ts:140](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/verify.ts#L140)

Checks a SNIP-12 message signed by a Falcon-512 account. Same shapes as
`typedData.verifyMessage`, with the options of `falcon512.verify` at the end.

### Parameters

#### message

`TypedData`

a TypedData message, or its hash (SNIP-12)

#### signature

`Signature`

the felts of a Falcon-512 signature: 61 (`'poseidon'`,
`'s2morrow'`), 60 (`'oz-hint'`) or 31 (`'oz-direct'`)

#### fullPublicKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\> \| readonly `BigNumberish`[]

the NIST Falcon-512 key (897 bytes,
as returned by `getPubKey()`), or the 29 felts of the packed key

#### accountAddress

`BigNumberish`

address of the account that signed the message, required
when `message` is a TypedData. With a hash, there is no address: the options come in its place

#### options?

[`Falcon512Options`](../../../../type-aliases/Falcon512Options.md)

`accountType`, as for `falcon512.verify`

### Returns

`boolean`

true if the message is verified

### Throws

when `message` is a TypedData and the account address is missing, or when the
public key or an option is invalid

### Example

```typescript
const signature = await mySigner.signMessage(myTypedData, accountAddress);
const msgHash = typedData.getMessageHash(myTypedData, accountAddress);
const result1 = falcon512.verifyMessage(myTypedData, signature, publicKey, accountAddress);
const result2 = falcon512.verifyMessage(msgHash, signature, publicKey);
// result1 = result2 = true
const ozSignature = await myOzSigner.signMessage(myTypedData, accountAddress);
const options = { accountType: 'oz-direct' } as const;
const result3 = falcon512.verifyMessage(myTypedData, ozSignature, publicKey, accountAddress, options);
const result4 = falcon512.verifyMessage(msgHash, ozSignature, publicKey, options);
// result3 = result4 = true (myOzSigner built with { accountType: 'oz-direct' })
```

## Call Signature

> **verifyMessage**(`message`, `signature`, `fullPublicKey`, `options?`): `boolean`

Defined in: [verify.ts:147](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/verify.ts#L147)

Checks a SNIP-12 message signed by a Falcon-512 account. Same shapes as
`typedData.verifyMessage`, with the options of `falcon512.verify` at the end.

### Parameters

#### message

`BigNumberish`

a TypedData message, or its hash (SNIP-12)

#### signature

`Signature`

the felts of a Falcon-512 signature: 61 (`'poseidon'`,
`'s2morrow'`), 60 (`'oz-hint'`) or 31 (`'oz-direct'`)

#### fullPublicKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\> \| readonly `BigNumberish`[]

the NIST Falcon-512 key (897 bytes,
as returned by `getPubKey()`), or the 29 felts of the packed key

#### options?

[`Falcon512Options`](../../../../type-aliases/Falcon512Options.md)

`accountType`, as for `falcon512.verify`

### Returns

`boolean`

true if the message is verified

### Throws

when `message` is a TypedData and the account address is missing, or when the
public key or an option is invalid

### Example

```typescript
const signature = await mySigner.signMessage(myTypedData, accountAddress);
const msgHash = typedData.getMessageHash(myTypedData, accountAddress);
const result1 = falcon512.verifyMessage(myTypedData, signature, publicKey, accountAddress);
const result2 = falcon512.verifyMessage(msgHash, signature, publicKey);
// result1 = result2 = true
const ozSignature = await myOzSigner.signMessage(myTypedData, accountAddress);
const options = { accountType: 'oz-direct' } as const;
const result3 = falcon512.verifyMessage(myTypedData, ozSignature, publicKey, accountAddress, options);
const result4 = falcon512.verifyMessage(msgHash, ozSignature, publicKey, options);
// result3 = result4 = true (myOzSigner built with { accountType: 'oz-direct' })
```

# Function: verifyMessage()

> **verifyMessage**(`message`, `signature`, `publicKey`, `accountAddress`, `options`): `boolean`

Defined in: [verify.ts:119](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/verify.ts#L119)

Checks off-chain a signature of a SNIP-12 message (TypedData), as the account does with
`is_valid_signature`.

## Parameters

### message

`TypedData`

the signed message

### signature

`Signature`

the signature: 491 felts

### publicKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\> \| readonly `BigNumberish`[]

the public key: 32 bytes, a hex string, or
its 2 felts

### accountAddress

`BigNumberish`

the address of the account that signed

### options

[`SlhDsaOptions`](../../../../type-aliases/SlhDsaOptions.md)

`accountType`: the type of the account

## Returns

`boolean`

true when the signature is valid

## Throws

when the options or the public key are invalid

## Example

```typescript
const options = { accountType: 'blake2s' } as const;
const signature = await mySigner.signMessage(myTypedData, accountAddress);
const result = slhDsa.verifyMessage(myTypedData, signature, publicKey, accountAddress, options);
// result = true
```

# Function: sign()

> **sign**(`msgHash`, `privKey`, `opts?`): [`ECDSASignature`](../../weierstrass/interfaces/ECDSASignature.md)

Defined in: node\_modules/@scure/starknet/index.d.ts:81

Signs a Stark message hash without prehashing it first.

## Parameters

### msgHash

`TArg`\<`Hex`\>

message hash inside the Stark field range

### privKey

`TArg`\<`Hex`\>

private key as bytes or hex

### opts?

`TArg`\<`SignOpts`\>

Optional ECDSA signing overrides. See SignOpts; `prehash: true` is not exposed because this wrapper signs a prehashed Stark message. Explicit `format` values are accepted and decoded back into the returned `Signature`.

## Returns

[`ECDSASignature`](../../weierstrass/interfaces/ECDSASignature.md)

Parsed Stark ECDSA signature.
If `opts.format` is `'recovered'`, the returned `Signature` preserves the recovery bit.

## Throws

On unsupported `opts.prehash` overrides. TypeError

## Throws

On Stark message hashes or signature values outside the Stark field range. RangeError

## Example

Sign a prehashed Stark message with a private key.
```ts
sign('1', '2');
```

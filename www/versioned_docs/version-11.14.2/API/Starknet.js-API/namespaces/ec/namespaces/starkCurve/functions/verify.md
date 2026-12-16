# Function: verify()

> **verify**(`signature`, `msgHash`, `pubKey`, `opts?`): `boolean`

Defined in: node\_modules/@scure/starknet/index.d.ts:99

Verifies a Stark signature against a message hash and public key.

## Parameters

### signature

`TArg`\<[`ECDSASignature`](../../weierstrass/interfaces/ECDSASignature.md) \| `Hex`\>

signature object or encoded signature bytes/hex

### msgHash

`TArg`\<`Hex`\>

message hash inside the Stark field range

### pubKey

`TArg`\<`Hex`\>

public key as bytes or hex

### opts?

`VerifyOpts`

Optional byte-signature decode options. See VerifyOpts; pass `format` to bypass legacy DER-first fallback and decode compact, recovered, or DER explicitly.

## Returns

`boolean`

Whether the signature is valid for the message hash.

## Throws

On Stark message hashes or signature values outside the Stark field range. RangeError

## Example

Verify a Stark signature against the message hash and public key.
```ts
import { getPublicKey, sign, verify } from '@scure/starknet';
const msgHash = '1';
const privKey = '2';
verify(sign(msgHash, privKey), msgHash, getPublicKey(privKey));
```

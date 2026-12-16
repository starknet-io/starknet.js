# Function: getSharedSecret()

> **getSharedSecret**(`privKeyA`, `pubKeyB`): `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@scure/starknet/index.d.ts:65

Computes the Stark ECDH shared secret for a private key and peer public key.

## Parameters

### privKeyA

`TArg`\<`Hex`\>

local private key as bytes or hex

### pubKeyB

`TArg`\<`Hex`\>

peer public key as bytes or hex

## Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Compressed shared point bytes.
Intentional API-compatibility behavior for existing callers.
This mirrors noble-curves' ECDH helper and returns the compressed shared curve
point, not the SEC 1 raw x-coordinate or KDF input.

## Example

Compute the shared secret from one private key and the peer public key.
```ts
import { getPublicKey, getSharedSecret } from '@scure/starknet';
getSharedSecret('1', getPublicKey('2'));
```

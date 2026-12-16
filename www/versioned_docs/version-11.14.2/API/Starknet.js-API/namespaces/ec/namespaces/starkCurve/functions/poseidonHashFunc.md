# Function: poseidonHashFunc()

> **poseidonHashFunc**(`x`, `y`, `fn?`): `Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Defined in: node\_modules/@scure/starknet/index.d.ts:345

Hashes two byte arrays with Poseidon and returns the encoded bytes.
Interprets inputs as unsigned big-endian integers and returns a minimal big-endian byte string, not a fixed 32-byte field encoding.

## Parameters

### x

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

first byte array

### y

`TArg`\<`Uint8Array`\<`ArrayBufferLike`\>\>

second byte array

### fn?

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

Poseidon permutation to use

## Returns

`Uint8Array`\<`ArrayBufferLike`\> & `Uint8Array`\<`ArrayBuffer`\>

Poseidon hash encoded as big-endian bytes.

## Example

Hash two byte arrays and return the Poseidon result as bytes.
```ts
poseidonHashFunc(new Uint8Array([1]), new Uint8Array([2]));
```

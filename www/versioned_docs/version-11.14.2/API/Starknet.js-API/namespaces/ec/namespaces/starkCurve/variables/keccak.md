# Variable: keccak

> `const` **keccak**: (`data`) => `bigint`

Defined in: node\_modules/@scure/starknet/index.d.ts:230

Computes Starknet keccak by truncating Keccak-256 to 250 bits.

## Parameters

### data

`TArg`\<`Uint8Array`\>

bytes to hash

## Returns

`bigint`

Hash as a bigint field element.
Keeps the low 250 bits of the Keccak-256 digest; it does not right-shift or reduce modulo
the Stark field.

## Example

Compute Starknet keccak for raw bytes.
```ts
keccak(new Uint8Array([1, 2, 3]));
```

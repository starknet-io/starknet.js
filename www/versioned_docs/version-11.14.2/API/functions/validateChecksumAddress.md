# Function: validateChecksumAddress()

> **validateChecksumAddress**(`address`): `boolean`

Defined in: [src/utils/address.ts:146](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/address.ts#L146)

Check that an address is written exactly as [getChecksumAddress](getChecksumAddress.md) writes it:
0x, then 64 characters with the leading zeros, and the uppercase letters of the checksum.

For any other way to write the address, the result is false, even if the address is valid.
For example, the result is false for an address in lowercase, without its leading zeros,
or without its 0x prefix. The RPC specification writes addresses without their leading zeros.
In most cases, the result is also false when there is a typing error.
To only check that an address is valid, use [validateAndParseAddress](validateAndParseAddress.md).

## Parameters

### address

`string`

## Returns

`boolean`

true only if the address is written exactly with its checksum

## Throws

when the address is not a valid Starknet address (same checks as
[validateAndParseAddress](validateAndParseAddress.md))

## Example

```typescript
const result1 = validateChecksumAddress("0x0000090591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF");
// result1 = true
const result2 = validateChecksumAddress("0x90591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF");
// result2 = false, because the leading zeros are missing
const result3 = validateChecksumAddress("0x0000090591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf");
// result3 = false, because all the letters are in lowercase
validateChecksumAddress("test");
// throws Error("Invalid Address Format")
```

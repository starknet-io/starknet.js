# Function: getChecksumAddress()

> **getChecksumAddress**(`address`): `string`

Defined in: [src/utils/address.ts:101](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/address.ts#L101)

Add a checksum to an address.
The checksum is the choice of the letters that are written in uppercase.
This choice depends on the address.
If one character is typed wrong, the uppercase letters do not match in most cases,
and [validateChecksumAddress](validateChecksumAddress.md) detects the error.

A string is read as hexadecimal, with or without its `0x` prefix: `'31'` is 0x31.
This is the same rule as in [validateAndParseAddress](validateAndParseAddress.md).

## Parameters

### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

## Returns

`string`

the address with its checksum: 0x, then 64 characters with the leading zeros.

## Throws

when the address is not a valid Starknet address (same checks as
[validateAndParseAddress](validateAndParseAddress.md))

## Example

```typescript
const address = "0x90591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf";
const result = getChecksumAddress(address);
// result = "0x0000090591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF"
// the same address without its 0x prefix gives the same result
const result2 = getChecksumAddress("90591d9fa3efc87067d95a643f8455e0b8190eb8cb7bfd39e4fb7571fdf");
// result2 = "0x0000090591D9fA3EfC87067d95a643f8455E0b8190eb8Cb7bFd39e4fb7571fDF"
```

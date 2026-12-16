# Function: isTypeStruct()

> **isTypeStruct**(`type`, `structs`): `boolean`

Defined in: [src/utils/calldata/cairo.ts:78](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/cairo.ts#L78)

Checks if a given type is a struct.

## Parameters

### type

`string`

The type to check for existence.

### structs

[`AbiStructs`](../../../../type-aliases/AbiStructs.md)

The collection of structs to search in.

## Returns

`boolean`

- True if the type exists in the structs, false otherwise.

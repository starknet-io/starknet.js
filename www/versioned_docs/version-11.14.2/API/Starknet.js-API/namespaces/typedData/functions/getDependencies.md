# Function: getDependencies()

> **getDependencies**(`types`, `type`, `dependencies?`, `contains?`, `revision?`): `string`[]

Defined in: [src/utils/typedData.ts:292](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/typedData.ts#L292)

Get the dependencies of a struct type. If a struct has the same dependency multiple times, it's only included once
in the resulting array.

The walk visits each type once, even when several types point to it, so its cost follows the size of the type
graph.

## Parameters

### types

`Record`\<`string`, [`StarknetType`](../../RPC/type-aliases/StarknetType.md)[]\>

The types object containing all defined types.

### type

`string`

The name of the type to get dependencies for.

### dependencies?

`string`[] = `[]`

The type names to leave out when `type` points to them.

### contains?

`string` = `''`

The type contained within the struct.

### revision?

[`TypedDataRevision`](../../RPC/type-aliases/TypedDataRevision.md) = `Revision.LEGACY`

The revision of the TypedData.

## Returns

`string`[]

The array of dependencies.

## Throws

Will throw an error if a type refers to itself, directly or through other types.

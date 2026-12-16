# Function: getStructHash()

> **getStructHash**\<`T`\>(`types`, `type`, `data`, `revision?`): `string`

Defined in: [src/utils/typedData.ts:681](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/typedData.ts#L681)

Get encoded data as a hash. The data should be a key -> value object with all the required values.
All dependent types are automatically encoded.

## Type Parameters

### T

`T` *extends* [`TypedData`](../../RPC/interfaces/TypedData.md)

## Parameters

### types

`T`\[`"types"`\]

The types object containing all defined types.

### type

`string`

The name of the type to hash.

### data

`T`\[`"message"`\]

The data to hash.

### revision?

[`TypedDataRevision`](../../RPC/type-aliases/TypedDataRevision.md) = `Revision.LEGACY`

The revision of the TypedData.

## Returns

`string`

The hash of the encoded data.

## Throws

Will throw an error if the types declare more than `constants.TYPED_DATA_MAX_TYPES` types, if the data needs more than `constants.TYPED_DATA_MAX_HASHED_FELTS` felts to hash, or if a type refers to itself.

## Example

```typescript
import exampleBaseTypes from '../../__mocks__/typedData/example_baseTypes.json';

const result = getStructHash(
   exampleBaseTypes.types,
   'StarknetDomain',
   exampleBaseTypes.domain as StarknetDomain,
   TypedDataRevision.ACTIVE
 );
 // result = "0x555f72e550b308e50c1a4f8611483a174026c982a9893a05c185eeb85399657";
```

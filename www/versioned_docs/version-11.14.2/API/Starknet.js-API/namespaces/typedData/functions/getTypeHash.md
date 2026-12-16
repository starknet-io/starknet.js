# Function: getTypeHash()

> **getTypeHash**(`types`, `type`, `revision?`): `string`

Defined in: [src/utils/typedData.ts:439](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/typedData.ts#L439)

Get a type string as hash.

## Parameters

### types

`Record`\<`string`, [`StarknetType`](../../RPC/type-aliases/StarknetType.md)[]\>

The types object containing all defined types.

### type

`string`

The name of the type to hash.

### revision?

[`TypedDataRevision`](../../RPC/type-aliases/TypedDataRevision.md) = `Revision.LEGACY`

The revision of the TypedData.

## Returns

`string`

The hash.

## Throws

Will throw an error if the types declare more than `constants.TYPED_DATA_MAX_TYPES` types, or if a type refers to itself, directly or through other types.

## Example

```typescript
import typedDataExample from '../../__mocks__/typedData/baseExample.json';

const result = getTypeHash(typedDataExample.types, 'StarkNetDomain');
// result = "0x1bfc207425a47a5dfa1a50a4f5241203f50624ca5fdf5e18755765416b8e288";
```

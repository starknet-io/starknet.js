# Function: encodeType()

> **encodeType**(`types`, `type`, `revision?`): `string`

Defined in: [src/utils/typedData.ts:369](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/typedData.ts#L369)

Encode a type to a string. All dependent types are alphabetically sorted.

## Parameters

### types

`Record`\<`string`, [`StarknetType`](../../RPC/type-aliases/StarknetType.md)[]\>

The types object containing all defined types.

### type

`string`

The name of the type to encode.

### revision?

[`TypedDataRevision`](../../RPC/type-aliases/TypedDataRevision.md) = `Revision.LEGACY`

The revision of the TypedData.

## Returns

`string`

The encoded string.

## Throws

Will throw an error if the types declare more than `constants.TYPED_DATA_MAX_TYPES` types, or if a type refers to itself, directly or through other types.

## Example

```typescript
import typedDataExample from '../../__mocks__/typedData/baseExample.json';

const result = encodeType(typedDataExample.types, 'Mail');
// result = "Mail(from:Person,to:Person,contents:felt)Person(name:felt,wallet:felt)";
```

# Type Alias: FormatResponse

> **FormatResponse** = `object`

Defined in: [src/contract/types/index.type.ts:133](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/contract/types/index.type.ts#L133)

Advance formatting used to get js types data as result

## Index Signature

\[`key`: `string`\]: `any`

## Examples

```typescript
// assign custom or existing method to resulting data
formatResponse: { balance: uint256ToBN },
```

```typescript
// define resulting data js types
const formatAnswer = { id: 'number', description: 'string' };
```

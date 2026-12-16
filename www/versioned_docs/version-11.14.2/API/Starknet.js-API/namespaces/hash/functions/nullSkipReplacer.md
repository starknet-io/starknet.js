# Function: nullSkipReplacer()

> **nullSkipReplacer**(`key`, `value`): `any`

Defined in: [src/utils/hash/classHash/cairo0.ts:26](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/hash/classHash/cairo0.ts#L26)

JSON replacer function that skips null values and empty arrays for specific keys
Used in legacy contract class serialization

## Parameters

### key

`string`

### value

`any`

## Returns

`any`

## Example

```typescript
const input = { a: null, attributes: [], debug_info: { x: 1 }, b: 2 };
const result = JSON.stringify(input, hash.nullSkipReplacer);
// result = '{"debug_info":null,"b":2}'
```

# Function: pascalToSnake()

> **pascalToSnake**(`text`): `string`

Defined in: [src/utils/encode.ts:294](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/encode.ts#L294)

String transformation util

Pascal case to screaming snake case

## Parameters

### text

`string`

The PascalCase string to convert.

## Returns

`string`

The converted snake_case string in uppercase.

## Example

```typescript
const pascalString = 'PascalCaseExample';
const result = encode.pascalToSnake(pascalString);
// result: 'PASCAL_CASE_EXAMPLE'
```

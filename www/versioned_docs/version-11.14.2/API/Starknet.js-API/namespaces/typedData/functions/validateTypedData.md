# Function: validateTypedData()

> **validateTypedData**(`data`): `data is TypedData`

Defined in: [src/utils/typedData.ts:210](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/typedData.ts#L210)

Validates that `data` matches the EIP-712 JSON schema, and that its type names are safe to hash.
SNIP-12 requires the request to be rejected when a declared type name:
- is a preset type name of the revision, like `u256`;
- ends with `*`, like `Order*`;
- in revision 1, is enclosed in parentheses, like `(Order)`, or is `enum`.

starknet.js reads the last three as syntax when it builds the type hash, but as plain names when
it encodes the values. For example, with `Order` and `Order*` both declared, the type hash of
`Order*` is the one of `Order`, while its values follow the fields of `Order*`: the type hash and
the values would not describe the same type.

## Parameters

### data

`unknown`

## Returns

`data is TypedData`

## Example

```typescript
const myTypedData = {
  types: {
    StarknetDomain: [
      { name: 'name', type: 'shortstring' },
      { name: 'version', type: 'shortstring' },
      { name: 'chainId', type: 'shortstring' },
      { name: 'revision', type: 'shortstring' },
    ],
    Order: [{ name: 'amount', type: 'u128' }],
  },
  primaryType: 'Order',
  domain: { name: 'Dex', version: 'v1', chainId: 'SN_MAIN', revision: '1' },
  message: { amount: 1000 },
};
const result1 = validateTypedData(myTypedData);
// result1 = true

const withStarName = {
  ...myTypedData,
  types: { ...myTypedData.types, 'Order*': [{ name: 'amount', type: 'u128' }] },
  primaryType: 'Order*',
};
const result2 = validateTypedData(withStarName);
// result2 = false
```

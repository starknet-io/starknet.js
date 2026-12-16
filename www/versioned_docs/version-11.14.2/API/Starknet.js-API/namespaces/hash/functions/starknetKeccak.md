# Function: starknetKeccak()

> **starknetKeccak**(`str`): `bigint`

Defined in: [src/utils/hash/selector.ts:50](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/hash/selector.ts#L50)

Calculate the BigInt Starknet Keccak hash for a given string
[Reference](https://docs.starknet.io/learn/protocol/cryptography#starknet-keccak)

## Parameters

### str

`string`

value to hash

## Returns

`bigint`

BigInt Keccak hash

## Example

```typescript
const result = starknetKeccak('test').toString();
// result = '61835310290161785288773114225739080147441215596947647498723774891619563096'
```

# Function: flattenEntryPointData()

> **flattenEntryPointData**(`data`, `encodedBuiltinsArray`): `bigint`[]

Defined in: [src/utils/hash/classHash/util.ts:52](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/hash/classHash/util.ts#L52)

Extract entry point data for hashing
Returns flattened array of [selector, offset, ...builtins] for each entry point

## Parameters

### data

[`ContractEntryPointFields`](../../../../type-aliases/ContractEntryPointFields.md)[]

### encodedBuiltinsArray

`bigint`[][]

## Returns

`bigint`[]

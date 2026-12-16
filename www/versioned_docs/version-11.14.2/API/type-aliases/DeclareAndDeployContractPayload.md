# Type Alias: DeclareAndDeployContractPayload

> **DeclareAndDeployContractPayload** = `Omit`\<[`UniversalDeployerContractPayload`](UniversalDeployerContractPayload.md), `"classHash"` \| `"abi"`\> & [`DeclareContractPayload`](DeclareContractPayload.md) & `object`

Defined in: [src/types/lib/index.ts:189](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L189)

## Type Declaration

### ~~abi?~~

> `optional` **abi?**: [`Abi`](Abi.md)

#### Deprecated

Ignored: the ABI is taken from `contract`. Will be removed in v12.

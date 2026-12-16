# Function: getAbiVersion()

> **getAbiVersion**(`abi`): `0` \| `1` \| `2`

Defined in: [src/utils/calldata/parser/index.ts:95](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/index.ts#L95)

Get the format of an abi, which tells which parser reads it: [AbiParser0](../classes/AbiParser0.md),
[AbiParser1](../classes/AbiParser1.md) or [AbiParser2](../classes/AbiParser2.md). It is the shape of the abi, not the version of Cairo.
- 0: a Cairo 0 abi.
- 1: a Cairo 1 abi with its functions at the top level. It comes from a Cairo V1 contract, or
  from a Cairo V2 contract with no `interface` entry: one with no external function, or one
  that declares its functions one by one with `#[external(v0)]`.
- 2: a Cairo 1 abi with `interface` entries, from a Cairo V2 contract written with interfaces.

## Parameters

### abi

[`Abi`](../type-aliases/Abi.md)

## Returns

`0` \| `1` \| `2`

the format of the abi

## Example

```ts
// Example 1: Return ABI version 2
const version = getAbiVersion([getInterfaceAbi()]);
// version === 2

// Example 2: Return ABI version 1
const version = getAbiVersion([getInterfaceAbi('core::bool')]);
// version === 1

// Example 3: Return ABI version 0
const version = getAbiVersion([getInterfaceAbi('felt')]);
// version === 0
```

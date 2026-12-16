# Function: getAbiContractVersion()

> **getAbiContractVersion**(`abi`): [`ContractVersion`](../../../../type-aliases/ContractVersion.md)

Defined in: [src/utils/calldata/cairo.ts:228](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/cairo.ts#L228)

Guess the Cairo version and the compiler version of a contract from the shape of its abi.

The compiler version is only a guess: '2' when the abi has an `interface` entry, '1' for
another Cairo 1 abi. The guess is wrong for a contract compiled by Cairo 2 that has no
`interface` entry (no external function, or functions declared one by one with
`#[external(v0)]`): the answer is '1'.
For a declared class, `provider.getContractVersion` gives the real compiler version: it reads
it in the Sierra program.

## Parameters

### abi

[`Abi`](../../../../type-aliases/Abi.md)

the abi of the contract

## Returns

[`ContractVersion`](../../../../type-aliases/ContractVersion.md)

the versions; `undefined` when the abi does not tell

## Example

```typescript
const version = cairo.getAbiContractVersion(myAbi);
// version = { cairo: '1', compiler: '2' }
```

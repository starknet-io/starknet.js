# Function: isCairo1Abi()

> **isCairo1Abi**(`abi`): `boolean`

Defined in: [src/utils/calldata/cairo.ts:188](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/cairo.ts#L188)

Test if an ABI comes from a Cairo 1 contract

## Parameters

### abi

[`Abi`](../../../../type-aliases/Abi.md)

representing the interface of a Cairo contract

## Returns

`boolean`

TRUE if it is an ABI from a Cairo1 contract

## Example

```typescript
const isCairo1: boolean = isCairo1Abi(myAbi: Abi);
```

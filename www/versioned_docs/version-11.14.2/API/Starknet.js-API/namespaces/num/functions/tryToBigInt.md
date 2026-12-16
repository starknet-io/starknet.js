# ~~Function: tryToBigInt()~~

> **tryToBigInt**(`value`): `bigint` \| `undefined`

Defined in: [src/utils/num.ts:66](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/num.ts#L66)

try to convert BigNumberish to bigint
in case of undefined return undefined

## Parameters

### value

[`BigNumberish`](../../../../type-aliases/BigNumberish.md) \| `undefined`

## Returns

`bigint` \| `undefined`

## Deprecated

Misleading name: it throws on an invalid value, such as `'0x'`.
Use `value === undefined ? undefined : num.toBigInt(value)` instead.
It will be removed in v12.

## Example

```typescript
tryToBigInt(0); // 0n
tryToBigInt(undefined); // undefined
```

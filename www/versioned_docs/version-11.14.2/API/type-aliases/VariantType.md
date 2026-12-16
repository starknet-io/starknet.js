# Type Alias: VariantType

> **VariantType** = [`CairoOptionVariant`](CairoOptionVariant.md) \| [`CairoResultVariant`](CairoResultVariant.md) \| `string` \| `number`

Defined in: [src/utils/calldata/parser/cairoTypeStrategy.type.ts:11](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/cairoTypeStrategy.type.ts#L11)

Which branch of an enum a value stands for.

`Option` and `Result` have their own named variants; a custom enum names its own, and a bare
index is accepted for the abi order.

# Type Alias: ResourceBoundsOverhead

> **ResourceBoundsOverhead** = `{ [K in keyof ResourceBounds]: ResourceBounds[K] extends object ? { [P in keyof ResourceBounds[K]]: number } : number }`

Defined in: [src/provider/types/spec.type.ts:137](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/spec.type.ts#L137)

Represents percentage overhead for each resource bound
numerical 50 means 50% overhead

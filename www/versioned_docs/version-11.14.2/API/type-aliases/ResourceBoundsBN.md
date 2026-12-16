# Type Alias: ResourceBoundsBN

> **ResourceBoundsBN** = `{ [K in keyof ResourceBounds]: ResourceBounds[K] extends object ? { [P in keyof ResourceBounds[K]]: bigint } : number }`

Defined in: [src/provider/types/spec.type.ts:148](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/spec.type.ts#L148)

Resource bounds in big number format

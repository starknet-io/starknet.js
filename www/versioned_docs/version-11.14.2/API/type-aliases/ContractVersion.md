# Type Alias: ContractVersion

> **ContractVersion** = `object`

Defined in: [src/types/lib/index.ts:403](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L403)

Represent Contract version

## Properties

### cairo

> **cairo**: [`CairoVersion`](CairoVersion.md)

Defined in: [src/types/lib/index.ts:405](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L405)

version of the cairo language

***

### compiler

> **compiler**: [`CompilerVersion`](CompilerVersion.md)

Defined in: [src/types/lib/index.ts:412](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L412)

Major version of the Cairo compiler used to compile the contract ('0' for Cairo 0).
`undefined` when unknown: for example with the option `compiler: false` of
`getContractVersion`, or for a compiler that this version of starknet.js does not know yet,
such as a future 3.x.

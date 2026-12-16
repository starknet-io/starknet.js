# Interface: OutsideExecutionOptions

Defined in: [src/types/outsideExecution.ts:4](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/outsideExecution.ts#L4)

## Properties

### caller

> **caller**: `string`

Defined in: [src/types/outsideExecution.ts:6](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/outsideExecution.ts#L6)

authorized executer of the transaction(s):  Hex address or "ANY_CALLER" or constants.OutsideExecutionCallerAny

***

### execute\_after

> **execute\_after**: [`BigNumberish`](../type-aliases/BigNumberish.md)

Defined in: [src/types/outsideExecution.ts:8](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/outsideExecution.ts#L8)

Unix timestamp of the beginning of the timeframe

***

### execute\_before

> **execute\_before**: [`BigNumberish`](../type-aliases/BigNumberish.md)

Defined in: [src/types/outsideExecution.ts:10](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/outsideExecution.ts#L10)

Unix timestamp of the end of the timeframe

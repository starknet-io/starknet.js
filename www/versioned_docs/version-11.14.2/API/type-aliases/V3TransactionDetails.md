# Type Alias: V3TransactionDetails

> **V3TransactionDetails** = `object`

Defined in: [src/types/lib/index.ts:230](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L230)

## Properties

### nonce

> **nonce**: [`BigNumberish`](BigNumberish.md)

Defined in: [src/types/lib/index.ts:231](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L231)

***

### version

> **version**: [`BigNumberish`](BigNumberish.md)

Defined in: [src/types/lib/index.ts:232](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L232)

***

### resourceBounds

> **resourceBounds**: [`ResourceBoundsBN`](ResourceBoundsBN.md)

Defined in: [src/types/lib/index.ts:233](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L233)

***

### tip

> **tip**: [`BigNumberish`](BigNumberish.md)

Defined in: [src/types/lib/index.ts:234](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L234)

***

### paymasterData

> **paymasterData**: [`BigNumberish`](BigNumberish.md)[]

Defined in: [src/types/lib/index.ts:235](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L235)

***

### accountDeploymentData

> **accountDeploymentData**: [`BigNumberish`](BigNumberish.md)[]

Defined in: [src/types/lib/index.ts:236](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L236)

***

### nonceDataAvailabilityMode

> **nonceDataAvailabilityMode**: [`EDataAvailabilityMode`](../Starknet.js-API/namespaces/RPC/type-aliases/EDataAvailabilityMode.md)

Defined in: [src/types/lib/index.ts:237](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L237)

***

### feeDataAvailabilityMode

> **feeDataAvailabilityMode**: [`EDataAvailabilityMode`](../Starknet.js-API/namespaces/RPC/type-aliases/EDataAvailabilityMode.md)

Defined in: [src/types/lib/index.ts:238](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L238)

***

### proofFacts?

> `optional` **proofFacts?**: [`BigNumberish`](BigNumberish.md)[]

Defined in: [src/types/lib/index.ts:240](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L240)

Proof facts to include in the transaction (RPC 0.10.1+)

***

### proof?

> `optional` **proof?**: `string`

Defined in: [src/types/lib/index.ts:242](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L242)

Proof for the transaction (RPC 0.10.1+) - base64 encoded string

# Type Alias: MlKemSignedCapsule

> **MlKemSignedCapsule** = `object`

Defined in: [mlkem/mlkem.type.ts:43](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L43)

What Bob sends to Alice: the capsule, signed by his account. Alice gives it to `decapsulate`.

## Properties

### senderAddress

> **senderAddress**: `starknet.BigNumberish`

Defined in: [mlkem/mlkem.type.ts:45](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L45)

The address of the account of Bob, who made the capsule and sent it.

***

### capsule

> **capsule**: `Uint8Array`

Defined in: [mlkem/mlkem.type.ts:47](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L47)

The capsule (1088 bytes).

***

### timestamp

> **timestamp**: `number`

Defined in: [mlkem/mlkem.type.ts:49](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L49)

The time of the encapsulation, from `encapsulate`.

***

### signature

> **signature**: `starknet.Signature`

Defined in: [mlkem/mlkem.type.ts:51](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L51)

The signature of the message of `encapsulate`, by the account of Bob.

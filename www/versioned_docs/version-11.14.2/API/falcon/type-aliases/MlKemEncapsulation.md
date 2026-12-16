# Type Alias: MlKemEncapsulation

> **MlKemEncapsulation** = `object`

Defined in: [mlkem/mlkem.type.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L29)

What `encapsulate` gives to Bob.

## Properties

### sharedSecret

> **sharedSecret**: `Uint8Array`

Defined in: [mlkem/mlkem.type.ts:31](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L31)

The shared secret (32 bytes). Bob keeps it secret.

***

### capsule

> **capsule**: `Uint8Array`

Defined in: [mlkem/mlkem.type.ts:33](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L33)

The capsule (1088 bytes). Bob sends it to Alice. Only Alice can open it.

***

### timestamp

> **timestamp**: `number`

Defined in: [mlkem/mlkem.type.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L35)

The time of the encapsulation, in seconds since 1970-01-01 (UTC).

***

### typedData

> **typedData**: `starknet.TypedData`

Defined in: [mlkem/mlkem.type.ts:37](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L37)

The message that Bob signs with his account, to show that the capsule comes from him.

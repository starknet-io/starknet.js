# Type Alias: MlKemKey

> **MlKemKey** = `object`

Defined in: [mlkem/mlkem.type.ts:4](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L4)

What `createKey` gives to Alice.

## Properties

### seed

> **seed**: `Uint8Array`

Defined in: [mlkem/mlkem.type.ts:6](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L6)

64 random bytes. Alice keeps them secret: `decapsulate` needs them to open a capsule.

***

### publicKey

> **publicKey**: `Uint8Array`

Defined in: [mlkem/mlkem.type.ts:8](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L8)

The ML-KEM-768 public key of Alice (1184 bytes). Alice publishes it.

***

### typedData

> **typedData**: `starknet.TypedData`

Defined in: [mlkem/mlkem.type.ts:10](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L10)

The message that Alice signs with her account, to link the public key to her account.

# Type Alias: MlKemSignedKey

> **MlKemSignedKey** = `object`

Defined in: [mlkem/mlkem.type.ts:17](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L17)

What Alice publishes: her ML-KEM public key, signed by her account. Bob gives it to
`encapsulate`.

## Properties

### keyOwnerAddress

> **keyOwnerAddress**: `starknet.BigNumberish`

Defined in: [mlkem/mlkem.type.ts:19](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L19)

The address of the account of Alice, which owns the ML-KEM key.

***

### publicKey

> **publicKey**: `Uint8Array`

Defined in: [mlkem/mlkem.type.ts:21](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L21)

The ML-KEM-768 public key of Alice (1184 bytes).

***

### validUntil

> **validUntil**: `number`

Defined in: [mlkem/mlkem.type.ts:23](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L23)

The end of validity of the key, in seconds since 1970-01-01 (UTC).

***

### signature

> **signature**: `starknet.Signature`

Defined in: [mlkem/mlkem.type.ts:25](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/mlkem/mlkem.type.ts#L25)

The signature of the message of `createKey`, by the account of Alice.

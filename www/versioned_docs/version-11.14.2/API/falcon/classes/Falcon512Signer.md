# Class: Falcon512Signer

Defined in: [Falcon512Signer.ts:65](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L65)

Signer for the Falcon-512 accounts (post-quantum signature), in pure TypeScript.

Falcon-512 is a signature scheme built on lattices, designed to resist attacks by quantum
computers. Four account contracts verify it on-chain, each with its own signature layout: the
`accountType` option of the constructor selects it (see `Falcon512AccountType`). Always pass it.
- `'poseidon'`: `Falcon512PoseidonAccountUpgradeable`, built on the Falcon-512 account component
  of OpenZeppelin Contracts for Cairo, which hashes the transaction with Poseidon. A signature is
  61 felts. Its key can change.
- `'s2morrow'`: the S2morrow account (https://github.com/feltroidprime/s2morrow): the same
  signatures as `'poseidon'`, but its key cannot change. Kept for compatibility. It is the
  default; this default will be reviewed in v12.
- `'oz-hint'` and `'oz-direct'`: the two Falcon-512 accounts of OpenZeppelin Contracts for Cairo
  (pre-release v4.1.0-rc.0), which hash it with SHAKE-256. A signature is 60 felts with the hint
  s1·h, which makes the on-chain check cheaper, or 31 felts without it.

Fees: the on-chain verification costs much more L2 gas than an ECDSA one. By default, the fee
estimates of `Account` skip the validation of the signature (`skipValidate: true`), so they leave
out this cost: pass `{ skipValidate: false }` to `execute`, `deployAccount` and `declare`.

Status:
- This is Falcon as submitted to Round 3 of the NIST post-quantum standardization, not FN-DSA
  (FIPS 206). FN-DSA is not final yet, and will most likely be incompatible with it.
- The Falcon code is a patched copy of `@noble/post-quantum` 0.7.1, kept until noble publishes
  the API this signer needs. noble has no independent audit: its author audited version 0.6.1
  (April 2026).
- Signing is not constant-time: do not sign where an attacker can measure its timing closely.
- Only V3 transactions are supported.

## Implements

- `SignerInterface`

## Constructors

### Constructor

> **new Falcon512Signer**(`secretKey`): `Falcon512Signer`

Defined in: [Falcon512Signer.ts:88](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L88)

Builds a signer for an S2morrow account, the default account type.

#### Parameters

##### secretKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

NIST Falcon-512 secret key (1281 bytes), Uint8Array or
hex string

#### Returns

`Falcon512Signer`

#### Deprecated

Pass the options, with an `accountType`: `new Falcon512Signer(secretKey,
{ accountType: 'poseidon' })`. The default `'s2morrow'` will be reviewed in v12.

#### Example

```typescript
const mySigner = new Falcon512Signer(secretKey);
// the same as new Falcon512Signer(secretKey, { accountType: 's2morrow' })
```

### Constructor

> **new Falcon512Signer**(`secretKey`, `options`): `Falcon512Signer`

Defined in: [Falcon512Signer.ts:108](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L108)

Builds a signer from a NIST Falcon-512 secret key. The key is fully checked, then copied: the
signer keeps its own copy, in a private field.

#### Parameters

##### secretKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

NIST Falcon-512 secret key (1281 bytes), Uint8Array or
hex string. Prefer a Uint8Array: a string cannot be wiped from memory.

##### options

[`Falcon512Options`](../type-aliases/Falcon512Options.md) \| `undefined`

`accountType`: the type of the account that checks the
signatures, `'poseidon'`, `'oz-hint'`, `'oz-direct'` or `'s2morrow'`. Without it, the default
is `'s2morrow'`; this default will be reviewed in v12

#### Returns

`Falcon512Signer`

#### Throws

when the secret key or an option is invalid

#### Example

```typescript
const { secretKey } = falcon512.generateKeyPair();
const mySigner = new Falcon512Signer(secretKey, { accountType: 'poseidon' });
const myOzSigner = new Falcon512Signer(secretKey, { accountType: 'oz-hint' });
new Falcon512Signer(new Uint8Array(1281), { accountType: 'poseidon' });
// throws Error("Falcon512: invalid secret key header")
```

## Methods

### fromFalconRs()

> `static` **fromFalconRs**(`secretKey`, `options?`): `Falcon512Signer`

Defined in: [Falcon512Signer.ts:146](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L146)

Builds a signer from a falcon-rs secret key (3584 bytes), converted to the NIST format.

Warning: falcon-rs derives the seed of its sampler from the public salt of each signature, so
the signatures it produced may leak information about the secret key. Use this for continuity
only; for real funds, generate a new key with `falcon512.generateKeyPair`. The S2morrow account
cannot change its key: a new key means a new account. An OpenZeppelin account can change its
key (see `signOwnershipAcceptance`).

#### Parameters

##### secretKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

the falcon-rs secret key (3584 bytes), or its hex string

##### options?

[`Falcon512Options`](../type-aliases/Falcon512Options.md)

`accountType`, as for the constructor

#### Returns

`Falcon512Signer`

a signer that holds the same key, in the NIST format

#### Throws

when the falcon-rs secret key or an option is invalid

#### Example

```typescript
const mySigner = Falcon512Signer.fromFalconRs(falconRsSecretKey); // 3584 bytes, from falcon-rs
const result = mySigner.getPackedPublicKey();
// result = ['0xb2cf4f8b3c6f60cc662f438970ad34017e260c52d7911297a42811ce3cea2b', …] (29 felts)
```

***

### getPubKey()

> **getPubKey**(): `Promise`\<`string`\>

Defined in: [Falcon512Signer.ts:166](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L166)

NIST Falcon-512 public key (897 bytes), as a hex string.

#### Returns

`Promise`\<`string`\>

the public key: 0x, then 1794 hex digits

#### Example

```typescript
const { secretKey } = falcon512.generateKeyPair();
const mySigner = new Falcon512Signer(secretKey, { accountType: 'poseidon' });
const result = await mySigner.getPubKey();
// result = '0x09…' (1796 characters; 09 is the header of the format)
```

#### Implementation of

`starknet.SignerInterface.getPubKey`

***

### getPackedPublicKey()

> **getPackedPublicKey**(): `string`[]

Defined in: [Falcon512Signer.ts:185](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L185)

The 29 felts of the public key, in the form the accounts store it: the `public_key` array of a
`'poseidon'` or OpenZeppelin account (whose constructor calldata is `29`, then these 29 felts),
or the constructor argument `pk_packed` of S2morrow. The same for the four account types.

#### Returns

`string`[]

the 29 felts, as hex strings (a new array at each call)

#### Example

```typescript
const { secretKey } = falcon512.generateKeyPair();
const mySigner = new Falcon512Signer(secretKey, { accountType: 'poseidon' });
const result = mySigner.getPackedPublicKey();
// result = ['0x…', …] (29 felts)
const constructorCalldata = CallData.compile({ public_key: result });
// constructorCalldata = ['29', '0x…', …]
```

***

### signMessage()

> **signMessage**(`typedData`, `accountAddress`): `Promise`\<`Signature`\>

Defined in: [Falcon512Signer.ts:201](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L201)

Signs a SNIP-12 message (TypedData) for off-chain use.

#### Parameters

##### typedData

`TypedData`

the message to sign

##### accountAddress

`string`

address of the account that signs the message

#### Returns

`Promise`\<`Signature`\>

the signature, as hex strings: 61 felts (`'poseidon'`,
`'s2morrow'`), 60 (`'oz-hint'`) or 31 (`'oz-direct'`)

#### Example

```typescript
const result = await mySigner.signMessage(myTypedData, accountAddress);
// result = ['0x…', …] ('poseidon': 61 felts, random salt); result[29] = '0x2' (salt length)
```

#### Implementation of

`starknet.SignerInterface.signMessage`

***

### signTransaction()

> **signTransaction**(`transactions`, `details`): `Promise`\<`Signature`\>

Defined in: [Falcon512Signer.ts:245](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L245)

Signs an INVOKE transaction (V3 only).

#### Parameters

##### transactions

`Call`[]

the calls of the transaction

##### details

`InvocationsSignerDetails`

the details needed to hash the transaction

#### Returns

`Promise`\<`Signature`\>

the signature, as hex strings: 61, 60 or 31 felts, according to
the account type

#### Throws

when the transaction is not V3

#### Example

```typescript
const calls: Call[] = [
  {
    contractAddress: '0x4718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d',
    entrypoint: 'transfer',
    calldata: ['0x123', '1000', '0'],
  },
];
const details: InvocationsSignerDetails = {
  walletAddress: accountAddress,
  chainId: constants.StarknetChainId.SN_SEPOLIA,
  cairoVersion: '1',
  version: '0x3',
  nonce: 1,
  resourceBounds: {
    l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
    l2_gas: { max_amount: 40000000n, max_price_per_unit: 20000000000n },
    l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
  },
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};
const result = await mySigner.signTransaction(calls, details);
// result = ['0x…', …] ('poseidon': 61 felts)
```

#### Implementation of

`starknet.SignerInterface.signTransaction`

***

### signDeployAccountTransaction()

> **signDeployAccountTransaction**(`details`): `Promise`\<`Signature`\>

Defined in: [Falcon512Signer.ts:300](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L300)

Signs the DEPLOY_ACCOUNT transaction of a Falcon-512 account (V3 only).

#### Parameters

##### details

`V3DeployAccountSignerDetails`

the details needed to hash the transaction

#### Returns

`Promise`\<`Signature`\>

the signature, as hex strings: 61, 60 or 31 felts, according to
the account type

#### Throws

when the transaction is not V3

#### Example

```typescript
const packedPublicKey = mySigner.getPackedPublicKey();
const classHash = '0x024c8f3dfa5425b4436f859316920f738fdddcc96d42a5c3ed174e084ad20b93';
const constructorCalldata = CallData.compile({ public_key: packedPublicKey });
const salt = packedPublicKey[0];
const details: DeployAccountSignerDetails = {
  classHash,
  constructorCalldata,
  addressSalt: salt,
  contractAddress: hash.calculateContractAddressFromHash(salt, classHash, constructorCalldata, 0),
  chainId: constants.StarknetChainId.SN_SEPOLIA,
  version: '0x3',
  nonce: 0,
  resourceBounds: {
    l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
    l2_gas: { max_amount: 60000000n, max_price_per_unit: 20000000000n },
    l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
  },
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};
const result = await mySigner.signDeployAccountTransaction(details);
// result = ['0x…', …] ('poseidon': 61 felts)
```

#### Implementation of

`starknet.SignerInterface.signDeployAccountTransaction`

***

### signDeclareTransaction()

> **signDeclareTransaction**(`details`): `Promise`\<`Signature`\>

Defined in: [Falcon512Signer.ts:346](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L346)

Signs a DECLARE transaction (V3 only).

#### Parameters

##### details

`V3DeclareSignerDetails`

the details needed to hash the transaction

#### Returns

`Promise`\<`Signature`\>

the signature, as hex strings: 61, 60 or 31 felts, according to
the account type

#### Throws

when the transaction is not V3

#### Example

```typescript
const details: DeclareSignerDetails = {
  senderAddress: accountAddress,
  classHash: '0x024c8f3dfa5425b4436f859316920f738fdddcc96d42a5c3ed174e084ad20b93',
  compiledClassHash: '0x2f249a8d153f384a9453363263dcf86f24f84eb278bf0bc1c5ffa71b7863145',
  chainId: constants.StarknetChainId.SN_SEPOLIA,
  version: '0x3',
  nonce: 2,
  resourceBounds: {
    l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
    l2_gas: { max_amount: 80000000n, max_price_per_unit: 20000000000n },
    l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
  },
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};
const result = await mySigner.signDeclareTransaction(details);
// result = ['0x…', …] ('poseidon': 61 felts)
```

#### Implementation of

`starknet.SignerInterface.signDeclareTransaction`

***

### signOwnershipAcceptance()

> **signOwnershipAcceptance**(`accountAddress`, `currentPublicKey`): `Promise`\<`string`[]\>

Defined in: [Falcon512Signer.ts:398](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/falcon/Falcon512Signer.ts#L398)

Signs the acceptance of a key change of an OpenZeppelin Falcon-512 account.

The account changes its key when it calls its own `set_public_key(new_public_key, signature)`:
the current key signs that transaction, as any other, and the new key must sign an acceptance.
Call this method on the signer of the new key, with the key that the account holds now. The
signed hash is Poseidon('StarkNet Message', 'accept_ownership', account address,
Poseidon(current key)). It holds no chain id, nonce or expiry: an acceptance is not single-use,
and the current key must still sign each key change.

#### Parameters

##### accountAddress

`BigNumberish`

the address of the account

##### currentPublicKey

readonly `BigNumberish`[]

the 29 felts of the key that the account holds now
(`getPackedPublicKey()` of its current signer, or its `get_public_key`)

#### Returns

`Promise`\<`string`[]\>

the acceptance, as hex strings, in the layout of this signer: 61
felts (`'poseidon'`), 60 (`'oz-hint'`) or 31 (`'oz-direct'`)

#### Throws

for an S2morrow signer (that account cannot change its key), or when the
current key has neither 29 felts nor none, or a value is not a felt252. Also when a subclass
makes `signRaw` return something else than an array of felts

#### Example

```typescript
const newSigner = new Falcon512Signer(newSecretKey, { accountType: 'oz-hint' });
const acceptance = await newSigner.signOwnershipAcceptance(
  falconAccount.address,
  currentSigner.getPackedPublicKey()
);
const { transaction_hash } = await falconAccount.execute(
  {
    contractAddress: falconAccount.address,
    entrypoint: 'set_public_key',
    calldata: CallData.compile({
      new_public_key: newSigner.getPackedPublicKey(),
      signature: acceptance,
    }),
  },
  { skipValidate: false }
);
await myProvider.waitForTransaction(transaction_hash);
// From now on, the account checks the signatures of newSigner.
```

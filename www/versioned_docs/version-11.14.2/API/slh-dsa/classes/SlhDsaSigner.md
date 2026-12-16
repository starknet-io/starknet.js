# Class: SlhDsaSigner

Defined in: [SlhDsaSigner.ts:58](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L58)

Signer for the SLH-DSA accounts (post-quantum signature, based on hash functions only), in pure
TypeScript.

The `accountType` option is required: it fixes the hash function, and a key belongs to one type
(see `SlhDsaAccountType`).
- `'blake2s'`: the account `SlhDsaBlake2sAccountUpgradeable`. SLH-DSA-128s, built as the SHA2
  instantiation of FIPS 205 (category 1), with BLAKE2s in place of SHA-256 and the full 32-byte
  ADRS. It does not conform to FIPS 205. A signature is 491 felts. Each signature uses a new random
  value, as FIPS 205 recommends.
- `'blake2s-tagged'`: the account `SlhBlake2s128sAccountUpgradeable`. SLH-DSA-128s, built as the
  SHAKE instantiation of FIPS 205 (category 1), with a tagged BLAKE2s-256 for each hash function
  and a 20-byte ADRS. It does not conform to FIPS 205. A signature is 491 felts. The messages are
  signed with the context `STARKNET/ACCOUNT-SIGNATURE/v0`, and signing is deterministic: the same
  key and hash always give the same signature. A key of another signer of this scheme, kept as a
  48-byte seed (SK.seed, SK.prf, PK.seed), gives the secret key: the seed, then PK.root (the last
  16 bytes of its public key).

Signing is slow: several seconds per signature in JavaScript (about 10 s with `'blake2s'`, on an
Intel Core i5-10300H with Node.js 26), and it blocks the thread. In a browser, sign in a Web
Worker.

Fees: the on-chain verification costs much more L2 gas than an ECDSA one. By default, the fee
estimates of `Account` skip the validation of the signature (`skipValidate: true`), so they leave
out this cost. Pass `{ skipValidate: false }` to `execute` and `declare` (each transaction is then
signed twice: for the estimate, then for the sending), or give the `resourceBounds` yourself.

Status:
- The account contracts are not audited.
- The SLH-DSA code is a copy of `@noble/post-quantum` 0.7.1, with the BLAKE2s variant added to it.
  The hash functions of `'blake2s-tagged'` are written in starknet.js (`taggedBlake2s.ts`).
- Only V3 transactions are supported.

## Implements

- `SignerInterface`

## Constructors

### Constructor

> **new SlhDsaSigner**(`secretKey`, `options`): `SlhDsaSigner`

Defined in: [SlhDsaSigner.ts:85](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L85)

Builds a signer from a secret key. The key is checked against the account type (about 1 s),
then copied: the signer keeps its own copy, in a private field.

#### Parameters

##### secretKey

`string` \| `Uint8Array`\<`ArrayBufferLike`\>

the secret key, 64 bytes, as a Uint8Array or a hex string.
Prefer a Uint8Array: a string cannot be wiped from memory.

##### options

[`SlhDsaOptions`](../type-aliases/SlhDsaOptions.md)

`accountType`: the type of the account that checks the
signatures. Required

#### Returns

`SlhDsaSigner`

#### Throws

when the options are invalid, or the secret key has a wrong length or does not
match the account type

#### Example

```typescript
const options = { accountType: 'blake2s' } as const;
const { secretKey } = slhDsa.generateKeyPair(options);
const mySigner = new SlhDsaSigner(secretKey, options);
new SlhDsaSigner(secretKey);
// throws Error('SLH-DSA: options with an accountType are required')
```

## Methods

### getPubKey()

> **getPubKey**(): `Promise`\<`string`\>

Defined in: [SlhDsaSigner.ts:110](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L110)

The public key (32 bytes: PK.seed, then PK.root), as a hex string.

#### Returns

`Promise`\<`string`\>

the public key: 0x, then 64 hex digits

#### Example

```typescript
const result = await mySigner.getPubKey();
// result = '0x…' (66 characters)
```

#### Implementation of

`starknet.SignerInterface.getPubKey`

***

### getPackedPublicKey()

> **getPackedPublicKey**(): `string`[]

Defined in: [SlhDsaSigner.ts:126](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L126)

The 2 felts of the public key, in the form the account stores it: PK.seed, then PK.root. The
constructor calldata of the account is `2`, then these 2 felts.

#### Returns

`string`[]

the 2 felts, as hex strings (a new array at each call)

#### Example

```typescript
const result = mySigner.getPackedPublicKey();
// result = ['0x…', '0x…']
const constructorCalldata = CallData.compile({ public_key: result });
// constructorCalldata = ['2', '0x…', '0x…']
```

***

### signMessage()

> **signMessage**(`typedData`, `accountAddress`): `Promise`\<`Signature`\>

Defined in: [SlhDsaSigner.ts:141](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L141)

Signs a SNIP-12 message (TypedData) for off-chain use. Takes about 10 s.

#### Parameters

##### typedData

`TypedData`

the message to sign

##### accountAddress

`string`

address of the account that signs the message

#### Returns

`Promise`\<`Signature`\>

the signature: 491 felts, as hex strings

#### Example

```typescript
const result = await mySigner.signMessage(myTypedData, accountAddress);
// result = ['0x…', …] (491 felts)
```

#### Implementation of

`starknet.SignerInterface.signMessage`

***

### signTransaction()

> **signTransaction**(`transactions`, `details`): `Promise`\<`Signature`\>

Defined in: [SlhDsaSigner.ts:184](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L184)

Signs an INVOKE transaction (V3 only). Takes about 10 s.

#### Parameters

##### transactions

`Call`[]

the calls of the transaction

##### details

`InvocationsSignerDetails`

the details needed to hash the transaction

#### Returns

`Promise`\<`Signature`\>

the signature: 491 felts, as hex strings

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
    l2_gas: { max_amount: 120000000n, max_price_per_unit: 20000000000n },
    l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
  },
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};
const result = await mySigner.signTransaction(calls, details);
// result = ['0x…', …] (491 felts)
```

#### Implementation of

`starknet.SignerInterface.signTransaction`

***

### signDeployAccountTransaction()

> **signDeployAccountTransaction**(`details`): `Promise`\<`Signature`\>

Defined in: [SlhDsaSigner.ts:237](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L237)

Signs the DEPLOY_ACCOUNT transaction of a SLH-DSA account (V3 only). Takes about 10 s.

#### Parameters

##### details

`V3DeployAccountSignerDetails`

the details needed to hash the transaction

#### Returns

`Promise`\<`Signature`\>

the signature: 491 felts, as hex strings

#### Throws

when the transaction is not V3

#### Example

```typescript
const classHash = '0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9';
const constructorCalldata = CallData.compile({ public_key: mySigner.getPackedPublicKey() });
const salt = stark.randomAddress();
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
    l2_gas: { max_amount: 120000000n, max_price_per_unit: 20000000000n },
    l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
  },
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};
const result = await mySigner.signDeployAccountTransaction(details);
// result = ['0x…', …] (491 felts)
```

#### Implementation of

`starknet.SignerInterface.signDeployAccountTransaction`

***

### signDeclareTransaction()

> **signDeclareTransaction**(`details`): `Promise`\<`Signature`\>

Defined in: [SlhDsaSigner.ts:282](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L282)

Signs a DECLARE transaction (V3 only). Takes about 10 s.

#### Parameters

##### details

`V3DeclareSignerDetails`

the details needed to hash the transaction

#### Returns

`Promise`\<`Signature`\>

the signature: 491 felts, as hex strings

#### Throws

when the transaction is not V3

#### Example

```typescript
const details: DeclareSignerDetails = {
  senderAddress: accountAddress,
  classHash: '0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9',
  compiledClassHash: '0x55bc1b837bfabfabb1907aed7ccd2688ecb1eda89ec6cf10fd6999799468359',
  chainId: constants.StarknetChainId.SN_SEPOLIA,
  version: '0x3',
  nonce: 2,
  resourceBounds: {
    l1_gas: { max_amount: 0n, max_price_per_unit: 50000000000000n },
    l2_gas: { max_amount: 900000000n, max_price_per_unit: 20000000000n },
    l1_data_gas: { max_amount: 1000n, max_price_per_unit: 100000n },
  },
  tip: 0,
  paymasterData: [],
  accountDeploymentData: [],
  nonceDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
  feeDataAvailabilityMode: RPC.EDataAvailabilityMode.L1,
};
const result = await mySigner.signDeclareTransaction(details);
// result = ['0x…', …] (491 felts)
```

#### Implementation of

`starknet.SignerInterface.signDeclareTransaction`

***

### signOwnershipAcceptance()

> **signOwnershipAcceptance**(`accountAddress`, `currentPublicKey`): `Promise`\<`string`[]\>

Defined in: [SlhDsaSigner.ts:334](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/slh-dsa/SlhDsaSigner.ts#L334)

Signs the acceptance of a key change of the SLH-DSA account. Takes about 10 s.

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

the 2 felts of the key that the account holds now
(`getPackedPublicKey()` of its current signer), or none for a first migration from a Stark
account

#### Returns

`Promise`\<`string`[]\>

the acceptance: 491 felts, as hex strings

#### Throws

when the current key has neither 2 felts nor none, or a value is not a felt252.
Also when a subclass makes `signRaw` return something else than an array of felts

#### Example

```typescript
const options = { accountType: 'blake2s' } as const;
const newSigner = new SlhDsaSigner(newSecretKey, options);
const acceptance = await newSigner.signOwnershipAcceptance(
  slhDsaAccount.address,
  currentSigner.getPackedPublicKey()
);
const { transaction_hash } = await slhDsaAccount.execute(
  {
    contractAddress: slhDsaAccount.address,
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

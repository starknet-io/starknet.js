---
sidebar_position: 4.5
---

# Post-quantum accounts (Falcon-512, SLH-DSA)

Starknet.js can sign the transactions of six post-quantum accounts: four Falcon-512 accounts and two SLH-DSA accounts. Their signatures are designed to resist quantum computers. This page explains why it matters, which account to choose, how to use it, how two post-quantum accounts can share a secret, and the limits.

## Why a post-quantum signature?

A standard Starknet account signs with ECDSA, on the Stark curve. The public key is computed from the private key. The reverse, finding the private key from the public key, is a problem that normal computers cannot solve: the security of ECDSA rests on it.

A large quantum computer could solve this problem. For NIST, the US standards agency, ECDSA is "no longer secure" against such a computer ([NISTIR 8105](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf), table 1). If a large quantum computer is ever built, it could compute the private key of an ECDSA account from its public key, which is visible on-chain. No such computer exists today: NIST describes these machines as "years or decades away" ([NIST PQC project](https://csrc.nist.gov/projects/post-quantum-cryptography)).

Changing the cryptography of a system takes years, so NIST prepares the change now:

- In 2022, NIST selected three post-quantum signature algorithms for standardization ([NIST, July 2022](https://www.nist.gov/news-events/news/2022/07/nist-announces-first-four-quantum-resistant-cryptographic-algorithms)). Two of them are used here: Falcon, and SPHINCS+, which became the standard SLH-DSA ([FIPS 205](https://csrc.nist.gov/pubs/fips/205/final), August 2024).
- In [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final) (October 2026), NIST deprecates ECDSA after 2030, and disallows it after 2035.

These two signatures rest on other math problems, believed to be hard even for a quantum computer:

- **Falcon-512** rests on lattices. Its signatures are small, and fast to make.
- **SLH-DSA** rests on hash functions only, the most cautious choice. Its signatures are big, and slow to make.

On Starknet, every account is a smart contract, so an account can check any kind of signature. To save gas, most accounts below replace the hash function of the standard with one that Cairo computes cheaply: Poseidon or BLAKE2s. So this page names each account by its signature, then its hash: Falcon-512/Poseidon, SLH-DSA-128s/BLAKE2s-tagged, and so on.

## Which account?

![Comparison for daily use. Usable every day: 1. Falcon-512/Poseidon, 16 ms to sign a transaction, a STRK transfer uses about 10 times the gas of an ECDSA one (0.28 STRK). 2. Falcon-512/SHAKE-256 (hint), OpenZeppelin: 9.6 ms, about 24 times. 3. Falcon-512/SHAKE-256 (direct), OpenZeppelin: 9.1 ms, about 32 times. Too slow for daily use, but built on hashes only: 4. SLH-DSA-128s/BLAKE2s-tagged: 5.8 s, about 20 times. 5. SLH-DSA-128s/BLAKE2s: 9.4 s, about 19 times. Missing a key property: 6. Falcon-512/Poseidon (S2morrow): no key change, no upgrade. 7. ECDSA: broken by a quantum computer.](./pictures/pq-accounts-daily-use.svg)

Three accounts stand out:

- **For daily use: Falcon-512/Poseidon** (`accountType: 'poseidon'`). The cheapest account that can change its key and upgrade its class. Its hash function, Poseidon, is not the one of the Falcon standard.
- **For long-term value: SLH-DSA-128s/BLAKE2s-tagged** (`accountType: 'blake2s-tagged'`). It rests on hash functions only. A signature takes about 6 seconds: fine for a vault, slow for daily use.
- **The closest to NIST: Falcon-512/SHAKE-256 (hint)** (`accountType: 'oz-hint'`), from [OpenZeppelin Contracts for Cairo](https://github.com/OpenZeppelin/cairo-contracts) (pre-release v4.1.0-rc.0). Falcon with SHAKE-256, as NIST studied it. A transfer uses about 2.3 times the gas of Falcon-512/Poseidon.

The other accounts have no advantage for a new account: Falcon-512/SHAKE-256 (direct) (`'oz-direct'`) uses more gas than the hint version, and SLH-DSA-128s/BLAKE2s (`'blake2s'`) is slower than the tagged version. Starknet.js keeps the S2morrow account for compatibility (see [Legacy: the S2morrow account](#legacy-the-s2morrow-account)).

All these accounts, except S2morrow, can change their key, upgrade their class, run outside executions (SNIP-9), give their key with `get_public_key`, and share a secret with ML-KEM. To compare their security (family, hash, closeness to a standard, code), see the [comparison article](https://github.com/PhilippeR26/starknet.js-workshop-typescript/blob/main/src/scripts/signature/post-quantum-accounts.md) of the Starknet.js workshop.

The classes are declared on Sepolia and Mainnet:

| Account                       | `accountType`      | Class hash                                                           |
| ----------------------------- | ------------------ | -------------------------------------------------------------------- |
| Falcon-512/Poseidon           | `'poseidon'`       | `0x024c8f3dfa5425b4436f859316920f738fdddcc96d42a5c3ed174e084ad20b93` |
| SLH-DSA-128s/BLAKE2s-tagged   | `'blake2s-tagged'` | `0x077bbf717b8d23178d2e21e9373e05526cc042c762a4421e65fcb9695f2b4c9c` |
| Falcon-512/SHAKE-256 (hint)   | `'oz-hint'`        | `0x014660ce3739fbde6e33d994cebd6a9fb20e800516b2e1b6c253d4d09baa9ae0` |
| Falcon-512/SHAKE-256 (direct) | `'oz-direct'`      | `0x016111958d61eedfa5a950b608997abb4981b548f1862d620cc9247461ddeeb1` |
| SLH-DSA-128s/BLAKE2s          | `'blake2s'`        | `0x07447ab103ca93652ba42729ff22f60f68784a7b57ac4383b71be5a159b3bd9`  |

## Use a Falcon-512 account

The Falcon tools are imported from `starknet/falcon`, an entry point of the `starknet` package: there is nothing else to install.

```typescript
import { Account, CallData, RpcProvider, cairo, hash } from 'starknet';
import { Falcon512Signer, falcon512 } from 'starknet/falcon';
```

### Create a key pair

```typescript
const { secretKey, publicKey } = falcon512.generateKeyPair();
const falconSigner = new Falcon512Signer(secretKey, { accountType: 'poseidon' });
```

The secret key is a `Uint8Array` of 1281 bytes, and the public key a `Uint8Array` of 897 bytes. The `accountType` option tells the signer which account it signs for: `'poseidon'`, `'oz-hint'` or `'oz-direct'`, as the class of the account. With a wrong `accountType`, the account rejects every transaction.

:::warning
Store the secret key safely: whoever has it controls the account. `Falcon512Signer` also accepts the key as a hex string, but a string cannot be erased from memory: prefer a `Uint8Array`.
:::

### Compute the address

The constructor of the account takes the public key as an array of 29 felts, given by `getPackedPublicKey()`. As for any array, its length comes first.

```typescript
const myProvider = new RpcProvider({ nodeUrl: `${myNodeUrl}` });

// Falcon-512/Poseidon. For an OpenZeppelin account, take its class hash in "Which account?".
const falconClassHash = '0x024c8f3dfa5425b4436f859316920f738fdddcc96d42a5c3ed174e084ad20b93';
const packedPublicKey = falconSigner.getPackedPublicKey(); // 29 felts
const constructorCalldata = CallData.compile({ public_key: packedPublicKey }); // ['29', …]
// The salt can be any felt. With the first felt of the key, the address depends on the key only.
const addressSalt = packedPublicKey[0];
const falconAddress = hash.calculateContractAddressFromHash(
  addressSalt,
  falconClassHash,
  constructorCalldata,
  0 // deployer address: 0 when the account deploys itself
);
console.log('Precalculated account address =', falconAddress);
```

Then send STRK to this address, as for [any new account](./create_account.md).

### Deploy the account

```typescript
const falconAccount = new Account({
  provider: myProvider,
  address: falconAddress,
  signer: falconSigner,
});

const { transaction_hash } = await falconAccount.deployAccount(
  {
    classHash: falconClassHash,
    constructorCalldata,
    addressSalt,
    contractAddress: falconAddress,
  },
  { skipValidate: false }
);
await myProvider.waitForTransaction(transaction_hash);
```

### Send transactions

`falconAccount` works like any other account. For example, a STRK transfer:

```typescript
const strkAddress = '0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d';
const { transaction_hash: transferHash } = await falconAccount.execute(
  {
    contractAddress: strkAddress,
    entrypoint: 'transfer',
    calldata: { recipient: recipientAddress, amount: cairo.uint256(10n ** 15n) },
  },
  { skipValidate: false }
);
await myProvider.waitForTransaction(transferHash);
```

`declare` takes the same `{ skipValidate: false }` option.

:::info Fees
Checking a post-quantum signature on-chain costs much more than checking an ECDSA one: a STRK transfer uses about 10 times more L2 gas with Falcon-512/Poseidon, and up to 32 times more with the other accounts (see [Which account?](#which-account)).

By default, Starknet.js estimates the fees without running the validation of the account, so the estimate would miss this cost. Always pass `{ skipValidate: false }`, as in the examples above.
:::

### Sign and verify a message

Messages follow SNIP-12, as with any account (see [Signature](./signature.md#sign-and-verify-following-eip712)). A signature has 61 felts with Falcon-512/Poseidon, 60 felts with the hint, 31 felts without it.

```typescript
const signature = await falconAccount.signMessage(myTypedData);

// Off-chain, with the public key and the accountType of the account:
const isValid = falcon512.verifyMessage(myTypedData, signature, publicKey, falconAccount.address, {
  accountType: 'poseidon',
});

// On-chain, with the account contract:
const isValidOnChain = await myProvider.verifyMessageInStarknet(
  myTypedData,
  signature,
  falconAccount.address
);
```

Anybody can read the public key of the account: `get_public_key` returns the length 29, then the 29 felts of the key.

```typescript
const storedKey = await myProvider.callContract({
  contractAddress: falconAccount.address,
  entrypoint: 'get_public_key',
});
const isValid2 = falcon512.verifyMessage(
  myTypedData,
  signature,
  storedKey.slice(1),
  falconAccount.address,
  { accountType: 'poseidon' }
);
```

### Change the key

The account can change its key, and keep its address. The account calls its own `set_public_key`: the current key signs this transaction, and the new key signs its acceptance.

```typescript
// A new key pair, created as in "Create a key pair". Store its secret key as safely as the first one.
const { secretKey: newSecretKey } = falcon512.generateKeyPair();
const newSigner = new Falcon512Signer(newSecretKey, { accountType: 'poseidon' });
const acceptance = await newSigner.signOwnershipAcceptance(
  falconAccount.address,
  falconSigner.getPackedPublicKey() // the current key of the account
);
const { transaction_hash: changeHash } = await falconAccount.execute(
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
await myProvider.waitForTransaction(changeHash);
// From now on, sign with newSigner:
const renewedAccount = new Account({
  provider: myProvider,
  address: falconAccount.address,
  signer: newSigner,
});
```

### Move an existing OpenZeppelin account to a post-quantum account

An OpenZeppelin account with a Stark (or Ethereum) key can become a post-quantum account. It keeps its address, its funds and its history. The account must be an OpenZeppelin `AccountUpgradeable` or `EthAccountUpgradeable`: its ABI has `upgrade`. Argent, Braavos and S2morrow accounts cannot do it.

Three rules:

1. **One transaction, signed by the current key**, with two calls to the account itself, in this order: `upgrade` to the post-quantum class, then `set_public_key` with the new key. Never send `upgrade` alone: the account would become unusable.
2. **The new key signs the acceptance**, with an empty current key: `[]`.
3. **The same `accountType`** as the new class, for the acceptance and for the signer afterwards.

This example moves the account to Falcon-512/SHAKE-256 (hint):

```typescript
// The existing account, with its Stark key.
const starkAccount = new Account({
  provider: myProvider,
  address: accountAddress,
  signer: starkPrivateKey,
});
const ozHintClassHash = '0x014660ce3739fbde6e33d994cebd6a9fb20e800516b2e1b6c253d4d09baa9ae0';
// The new Falcon key. Store its secret key safely BEFORE you send the transaction.
const { secretKey } = falcon512.generateKeyPair();
const falconSigner = new Falcon512Signer(secretKey, { accountType: 'oz-hint' });
const acceptance = await falconSigner.signOwnershipAcceptance(accountAddress, []);
const { transaction_hash: migrationHash } = await starkAccount.execute(
  [
    {
      contractAddress: accountAddress,
      entrypoint: 'upgrade',
      calldata: CallData.compile({ new_class_hash: ozHintClassHash }),
    },
    {
      contractAddress: accountAddress,
      entrypoint: 'set_public_key',
      calldata: CallData.compile({
        new_public_key: falconSigner.getPackedPublicKey(),
        signature: acceptance,
      }),
    },
  ],
  { skipValidate: false }
);
// waitForTransaction does not throw when a transaction fails: check it.
const receipt = await myProvider.waitForTransaction(migrationHash);
if (!receipt.isSuccess()) throw new Error('Migration failed: the account keeps its Stark key.');
// From now on, the same address signs with Falcon:
const falconAccount = new Account({
  provider: myProvider,
  address: accountAddress,
  signer: falconSigner,
});
```

The same migration works toward the other accounts of this page, except S2morrow: Falcon-512/SHAKE-256 (direct), Falcon-512/Poseidon, SLH-DSA-128s/BLAKE2s-tagged and SLH-DSA-128s/BLAKE2s. Use the class hash and the signer of the target account.

## Use an SLH-DSA account

The SLH-DSA tools are imported from `starknet/slh-dsa`, another entry point of the `starknet` package.

```typescript
import { SlhDsaSigner, slhDsa } from 'starknet/slh-dsa';

const options = { accountType: 'blake2s-tagged' } as const;
const { secretKey, publicKey } = slhDsa.generateKeyPair(options); // about 1 s
const slhSigner = new SlhDsaSigner(secretKey, options); // checks the key: about 1 s
const slhClassHash = '0x077bbf717b8d23178d2e21e9373e05526cc042c762a4421e65fcb9695f2b4c9c';
```

Then follow the steps of a Falcon-512 account, with `slhSigner` and `slhClassHash`: compute the address, deploy the account, send transactions, sign messages and change the key. The differences:

- The `accountType` option is required: `'blake2s-tagged'` or `'blake2s'`. A key belongs to one type.
- The secret key has 64 bytes, and the public key 32 bytes. `getPackedPublicKey()` gives 2 felts, and a signature has 491 felts.
- A signature takes about 6 seconds with `'blake2s-tagged'` and 9 seconds with `'blake2s'`, and blocks the JavaScript thread: in a browser, sign in a Web Worker. With `{ skipValidate: false }`, each transaction is signed twice, for the fee estimate and for the sending. To sign it once, give the `resourceBounds` yourself.
- With `'blake2s-tagged'`, the same key and hash always give the same signature.
- To check a message off-chain: `slhDsa.verifyMessage(myTypedData, signature, publicKey, accountAddress, options)`.

## Share a secret between two post-quantum accounts {#share-a-secret-between-two-falcon-accounts}

Falcon and SLH-DSA only sign. To share a secret, for example the key of an encrypted message, two post-quantum accounts use ML-KEM-768 (FIPS 203), a post-quantum key exchange, with the `mlkem` namespace of `starknet/falcon`. It accepts the accounts that give their key with `get_public_key`: Falcon-512/Poseidon, the two OpenZeppelin accounts and the two SLH-DSA accounts, in any mix. Each side signs its part with its account: a wallet can do it with `signMessage`.

Every part of the exchange resists quantum computers. NIST ranks these algorithms in security categories, from 1 (as hard to break as AES-128) to 5 (as hard as AES-256): Falcon-512 and SLH-DSA-128s are in category 1, ML-KEM-768 in category 3, and AES-256 in category 5. So the whole exchange is at category 1, the level of the signatures.

![The exchange, step by step. 1: Alice sends to Bob her ML-KEM public key, signed by her account. 2: Bob reads the public key of the account of Alice on Starknet, checks her signature, then sends to Alice a capsule, signed by his account. 3: Alice reads the public key of the account of Bob, checks his signature, and opens the capsule: both have the same secret, never sent. 4: Alice sends to Bob a text encrypted with AES-256-GCM. 5: Bob decrypts it.](./pictures/mlkem-exchange.svg)

```typescript
import { gcm } from '@noble/ciphers/aes.js';
import { bytesToUtf8, randomBytes, utf8ToBytes } from '@noble/ciphers/utils.js';
import { mlkem } from 'starknet/falcon';

// aliceAccount and bobAccount: two deployed post-quantum accounts (Account or WalletAccount).

// 1. Alice creates an ML-KEM key, valid for one hour, and signs it with her account.
const validUntil = Math.floor(Date.now() / 1000) + 3600; // in seconds
const aliceKey = mlkem.createKey(await myProvider.getChainId(), validUntil);
const signedKey = {
  keyOwnerAddress: aliceAccount.address,
  publicKey: aliceKey.publicKey,
  validUntil,
  signature: await aliceAccount.signMessage(aliceKey.typedData),
};
// Alice keeps aliceKey.seed secret, and sends signedKey to Bob.

// 2. encapsulate first checks the signature of Alice, with the key of her account read on-chain,
//    and throws if it is not valid. Only then does it give Bob the secret and a capsule. Bob signs
//    the capsule.
const bobSide = await mlkem.encapsulate(myProvider, signedKey, bobAccount.address);
const signedCapsule = {
  senderAddress: bobAccount.address,
  capsule: bobSide.capsule,
  timestamp: bobSide.timestamp,
  signature: await bobAccount.signMessage(bobSide.typedData),
};
// Bob keeps bobSide.sharedSecret secret, and sends signedCapsule to Alice.

// 3. decapsulate first checks the signature of Bob, with the key of his account read on-chain,
//    and throws if it is not valid. Only then does it open the capsule: Alice gets the same secret.
const aliceSecret = await mlkem.decapsulate(
  myProvider,
  signedCapsule,
  aliceAccount.address,
  aliceKey.seed
);

// 4. Alice encrypts a text with AES-256-GCM. The secret (32 bytes) is the key.
const nonce = randomBytes(12); // a new nonce for each message
const encrypted = gcm(aliceSecret, nonce).encrypt(utf8ToBytes('Meet me at noon.'));
// Alice sends nonce and encrypted to Bob.

// 5. Bob decrypts the text with his copy of the secret.
const text = bytesToUtf8(gcm(bobSide.sharedSecret, nonce).decrypt(encrypted));
// text = 'Meet me at noon.'
```

- `encapsulate` and `decapsulate` check each signature with the key of the account, read on-chain (`get_public_key`). They refuse any other account, like a Stark account or an S2morrow account.
- Only the capsule travels, and only the seed of Alice can open it. If the seed leaks, every capsule made for its key can be opened: keep `validUntil` short, and store the seed safely.
- With AES-GCM, never use the same nonce twice with the same key. `decrypt` throws if the encrypted text was changed. `gcm` comes from `@noble/ciphers` (`npm install @noble/ciphers`); any AES-GCM works.
- A capsule received twice gives the same secret again: refusing it is the job of the application.

## Legacy: the S2morrow account

The [S2morrow](https://github.com/feltroidprime/s2morrow) account uses the least gas, but it cannot change its key, upgrade its class, run outside executions (SNIP-9) or give its key: a weakness of Falcon or of its key would mean a new account. Starknet.js keeps it for compatibility: do not use it for a new account.

Its signatures are the ones of Falcon-512/Poseidon (61 felts). The steps are the ones of a Falcon-512 account, with three differences:

```typescript
const falconSigner = new Falcon512Signer(secretKey, { accountType: 's2morrow' });
const falconClassHash = '0x37c7626b50ba517835c9556b53bce57cb6633704bb702f8c2f13a44cf151d5';
const constructorCalldata = CallData.compile(falconSigner.getPackedPublicKey()); // no length
```

To check a signature off-chain, you need the public key from its owner: the account cannot give it.

### Keys created with falcon-rs

If your secret key comes from falcon-rs (3584 bytes), build the signer with:

```typescript
const falconSigner = Falcon512Signer.fromFalconRs(falconRsSecretKey);
```

:::warning
falcon-rs derives the random seed of each signature from its public salt, so the signatures it produced may leak information about the secret key. Use such a key only to keep using an existing account. For real funds, generate a new key with `falcon512.generateKeyPair()`, for an account that can [change its key](#change-the-key).
:::

## Limits

- **Falcon, not yet FN-DSA.** This is Falcon as submitted to Round 3 of the NIST process. The NIST standard based on Falcon, FN-DSA (FIPS 206), is still in development ([NIST](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization), August 2026). The README of noble, the library this code comes from, says that FN-DSA would most likely be incompatible with Falcon.
- **SLH-DSA, with another hash.** The two SLH-DSA accounts follow FIPS 205 with BLAKE2s in place of its hash functions, to save gas: they do not conform to FIPS 205.
- **No published audit of the accounts.** The Falcon accounts of OpenZeppelin come with the pre-release v4.1.0-rc.0, after the last audit of OpenZeppelin Contracts for Cairo (v4.0.0, July 2026). The S2morrow repository mentions no audit. The Falcon-512/Poseidon and SLH-DSA accounts are not audited either.
- **A copy of noble, without independent audit.** The Falcon, SLH-DSA and ML-KEM code is a copy of [`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum) 0.7.1, with two additions: signing a Falcon hash point computed outside noble (now merged in noble, [PR #55](https://github.com/paulmillr/noble-post-quantum/pull/55)), and the BLAKE2s variants of SLH-DSA. noble has no independent audit: its author audited version 0.6.1 (April 2026).
- **Not constant-time.** The time needed to sign can depend on the secret key. Do not sign on a machine where an attacker can measure this time closely, like a shared server.

Complete scripts are in the [Starknet.js workshop](https://github.com/PhilippeR26/starknet.js-workshop-typescript/tree/main/src/scripts/signature): `falcon512/OZfalcon512-poseidon/` for Falcon-512/Poseidon, `slh-dsa/slh-dsa-shake2s-128/` for SLH-DSA-128s/BLAKE2s-tagged, and `falcon512/OZfalcon512/` for the OpenZeppelin accounts (deployment, key change, migration, shared secret).

For more details, see the security notes of [`starknet/falcon`](https://github.com/starknet-foundation/starknet.js/blob/develop/src/falcon/SECURITY.md) and [`starknet/slh-dsa`](https://github.com/starknet-foundation/starknet.js/blob/develop/src/slh-dsa/SECURITY.md), and their API: [`starknet/falcon`](../../API/falcon/index.md) and [`starknet/slh-dsa`](../../API/slh-dsa/index.md).

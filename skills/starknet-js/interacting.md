# Providers, accounts, contracts, transactions

## RpcProvider

```ts
import { RpcProvider, constants, BlockTag } from 'starknet';

const provider = new RpcProvider({ nodeUrl: 'https://…/rpc/v0_10' }); // default channel: RPC 0.10.5
const provider09 = new RpcProvider({ nodeUrl: '…/rpc/v0_9', specVersion: '0.9.0' });
const auto = await RpcProvider.create({ nodeUrl }); // queries the node, picks the right channel
const sepolia = new RpcProvider(); // random public Sepolia node
const mainnet = new RpcProvider({ nodeUrl: constants.NetworkName.SN_MAIN });
```

- The constructor does NOT read the RPC version from the URL: pass `specVersion` or use `RpcProvider.create()`.
- Supported RPC specs: **0.9.0, 0.10.0, 0.10.2, 0.10.3, 0.10.4, 0.10.5**. Devnet: `http://127.0.0.1:5050/rpc`.
- Useful: `getSpecVersion()`, `getBlock('latest')`, `getClassAt(addr)` (→ `{ abi }`), `getNonceForAddress`, `getEvents`, `waitForTransaction`.
- Batching: `new RpcProvider({ batch: 0 })` merges concurrent requests into one HTTP call.
- Errors: `catch (e) { if (e instanceof RpcError && e.isType('CONTRACT_NOT_FOUND')) … }`.

## WebSocket: requests and subscriptions on one socket

`RpcProvider` over HTTP is the default. `WebSocketProvider` keeps one socket open for both requests and subscriptions. It **is** an `RpcProvider`, so `Account` and `Contract` accept it.

```ts
import { WebSocketProvider } from 'starknet';

const wsProvider = new WebSocketProvider({ nodeUrl: 'wss://…/rpc/v0_10' }); // or await WebSocketProvider.create({ nodeUrl })
const blockNumber = await wsProvider.getBlockNumber(); // the usual provider methods

const sub = await wsProvider.subscriptions.subscribeNewHeads();
sub.on((header) => console.log(header.block_number)); // one handler at a time
sub.off(); // detach the handler, keep the stream (data is buffered until the next on())
const detach = sub.onClose(() => console.warn('stream over')); // also when the node refuses to restore it
await sub.unsubscribe();

wsProvider.dispose(); // closes the socket
```

- Other streams: `subscribeEvents({ fromAddress })`, `subscribeTransactionStatus`, `subscribeNewTransactions`, `subscribeNewTransactionReceipts`.
- The socket is a separate object, a transport: `HttpTransport`, `WsTransport` or `ReconnectingWsTransport`. Any provider accepts `{ transport }` instead of `nodeUrl`. To share one socket (in React: at module scope, components own only their subscriptions), build it once: `new WebSocketProvider({ transport: new ReconnectingWsTransport({ nodeUrl }) })`. Then close the transport (`transport.close()`), never the providers: `dispose()` closes the socket for every consumer.

## Account

```ts
import { Account, EthSigner } from 'starknet';

const account = new Account({
  provider,
  address: accountAddress,
  signer: privateKey, // string | Uint8Array | SignerInterface (e.g. new EthSigner(pk))
  // optional: cairoVersion: '1', paymaster, deployer (defaultDeployer | legacyDeployer),
  // defaultTipType: 'recommendedTip' | 'minTip' | 'maxTip' | 'averageTip' | 'medianTip' | 'modeTip' | 'p90Tip' | 'p95Tip'
});
```

Only V3 transactions (STRK fees). Fee control per call via details object: `{ tip, resourceBounds, nonce, blockIdentifier }`.

```ts
// fees: estimate then reuse
const { resourceBounds } = await account.estimateInvokeFee(calls);
const tipStats = await provider.getEstimateTip();
const res = await account.execute(calls, { resourceBounds, tip: tipStats.recommendedTip });

// multicall — atomic, single transaction, ordered
const res2 = await account.execute([call1, call2, call3]);
await provider.waitForTransaction(res2.transaction_hash);
```

Other: `account.getNonce()`, `account.signMessage(typedData)`, `account.getSignedTransaction(calls)` (build without sending), `account.executeFromOutside` (SNIP-9), `account.executePaymasterTransaction` (SNIP-29 gas in any token).

## Signers

`signer` takes a Stark private key (`string` | `Uint8Array`) or any `SignerInterface`. A signer must match the kind of account contract: with the wrong one, the account rejects every transaction.

| Signer                                       | Import from        | Account                                                                     |
| -------------------------------------------- | ------------------ | --------------------------------------------------------------------------- |
| private key, or `new Signer(pk)`             | `starknet`         | accounts that check a Stark-curve ECDSA signature (most accounts)           |
| `new EthSigner(pk)`                          | `starknet`         | accounts that check an Ethereum (secp256k1) signature                       |
| `LedgerSigner231`, `LedgerSigner221`, `…111` | `starknet/ledger`  | Ledger hardware wallet: `231` for the Starknet app ≥ 2.3.1, `111` for 1.1.1 |
| `Falcon512Signer`                            | `starknet/falcon`  | post-quantum Falcon-512 accounts                                            |
| `SlhDsaSigner`                               | `starknet/slh-dsa` | post-quantum SLH-DSA accounts                                               |

For the post-quantum accounts starknet.js supports, the `accountType` option names the account class:

```ts
import { Falcon512Signer, falcon512 } from 'starknet/falcon';
import { SlhDsaSigner, slhDsa } from 'starknet/slh-dsa';

const { secretKey } = falcon512.generateKeyPair();
const falconSigner = new Falcon512Signer(secretKey, { accountType: 'poseidon' }); // or 'oz-hint', 'oz-direct', 's2morrow'
const constructorCalldata = CallData.compile({ public_key: falconSigner.getPackedPublicKey() }); // 29 felts
const falconAccount = new Account({ provider, address: falconAddress, signer: falconSigner });
await falconAccount.execute(calls, { skipValidate: false }); // same option for deployAccount and declare

const options = { accountType: 'blake2s-tagged' } as const; // or 'blake2s'
const slhSigner = new SlhDsaSigner(slhDsa.generateKeyPair(options).secretKey, options);
```

- Pass `{ skipValidate: false }` to `execute`, `deployAccount` and `declare`. The fee estimate skips the account validation by default, and checking a post-quantum signature costs far more gas than ECDSA: the estimate would be too low.
- Always give `accountType`. SLH-DSA has no default and throws without it. For Falcon-512, the default `'s2morrow'` (constructor without options) is deprecated.
- Signature sizes: Falcon-512 61 felts (`'poseidon'`, `'s2morrow'`), 60 (`'oz-hint'`), 31 (`'oz-direct'`); SLH-DSA 491 felts, with a public key of 2 felts.
- An SLH-DSA signature takes several seconds (about 6 s with `'blake2s-tagged'`, 9 s with `'blake2s'`) and blocks the JS thread. With `skipValidate: false`, each transaction is signed twice (estimate, then send): give `resourceBounds` yourself to sign once.
- Off-chain check: `falcon512.verifyMessage(typedData, signature, publicKey, accountAddress, options)`, same arguments for `slhDsa.verifyMessage`.
- Class hashes and the choice of account (OpenZeppelin Falcon-512 accounts included): https://starknet-js.com/docs/guides/account/postQuantum

## Contract

```ts
import { Contract, json } from 'starknet';
// parse compiled artifacts with json.parse (handles bigints), NOT JSON.parse
const sierra = json.parse(fs.readFileSync('./x.contract_class.json').toString('ascii'));

const myContract = new Contract({
  abi: sierra.abi,
  address: contractAddress,
  providerOrAccount: account, // Provider = read-only; Account = read-write
});
```

- Read (view fn): `const v = await myContract.get_balance(addr);` — parsed JS value (see calldata.md).
- Write: `const { transaction_hash } = await myContract.transfer(to, amount);` then `waitForTransaction`.
- `myContract.withOptions({ blockIdentifier, tip, resourceBounds, parseRequest, parseResponse, formatResponse, waitForTransaction }).fn(args)` — applies to the **next call only**. With `waitForTransaction: true`, `invoke` waits and returns the successful receipt (throws on failure). Options are given only this way: an object passed after the arguments is read as one more argument (`Invalid number of arguments`), and a `typedv2` contract refuses it at compile time.
- `myContract.estimateFee.transfer(to, amount)` → `{ resourceBounds, … }`.
- `myContract.populate('fn', args)` → `Call` for multicall; `myContract.compile('fn', args)` → `Calldata`.
- Dynamic name: `await myContract[fnName](...args)`. Check deployment: `await myContract.isDeployed()`.
- Typed ABI (autocompletion): `const typed = myContract.typedv2(myAbiAsConst);` (abi-wan-kanabi).

## Receipts

```ts
const txR = await provider.waitForTransaction(transaction_hash);
txR.isSuccess();
txR.isReverted();
txR.isError();
txR.statusReceipt; // 'SUCCEEDED' | 'REVERTED' | 'ERROR'
txR.match({
  SUCCEEDED: (r) => console.log('ok', r),
  REVERTED: (r) => console.log('reverted', r.revert_reason),
  _: () => console.log('other'),
});
if (txR.isSuccess()) {
  const receipt = txR.value;
} // raw receipt (events, actual_fee, …)
```

## Declare & deploy

```ts
// one-shot: declare (if needed) + deploy + ready-to-use instance
const myContract = await Contract.factory({
  contract: sierra,
  casm, // or: classHash (+ optional abi) for deploy-only
  account,
  constructorCalldata: { name: 'MyToken', symbol: 'MTK' }, // ABI-checked
  // salt, unique: false → predictable address
});

// fine-grained account methods
const d = await account.declareIfNot({ contract: sierra, casm }); // '' tx hash if known
const dep = await account.deployContract({ classHash, constructorCalldata, abi }); // via UDC
const both = await account.declareAndDeploy({ contract: sierra, casm, constructorCalldata });
// ABI-checked before declaring: one item per constructor parameter ({ recipient, amount: 1000n }),
// never felts split by hand ([recipient, 1000n, 0n] → Invalid number of arguments)
const newAcc = await account.deployAccount({ classHash, constructorCalldata, addressSalt });
```

Address precomputation: `hash.calculateContractAddressFromHash(salt, classHash, constructorCalldata, deployerOrZero)`.

## Events

```ts
// from a receipt (contract must have emitted them)
const events = myContract.parseEvents(txR); // [{ EventName: { field: value } }]

// searching blocks
const keyFilter = [[num.toHex(hash.starknetKeccak('EventPanic'))], ['0x8']];
// semantics: [[A,B],[C]] = (key0 = A or B) AND (key1 = C); [[]] = no filter on that key
const chunk = await provider.getEvents({
  address,
  from_block: { block_number: n0 },
  to_block: { block_number: n1 },
  keys: keyFilter,
  chunk_size: 100,
  // loop with continuation_token: chunk.continuation_token until undefined
});
```

Caution: events defined in a Cairo component without `#[flat]` carry extra leading key hashes — shift the filter accordingly.

## Fast consecutive transactions (gaming)

FastExecute plugin (installed by default) + `blockIdentifier: BlockTag.PRE_CONFIRMED` on the provider (RPC ≥ 0.9): `account.fastExecute(call, { tip }, { retries: 30, retryInterval: 500 })` → `{ isReady, … }` in 2–3 s instead of >10 s. Not for deployments; heavy on the node.

## Utilities cheat-sheet

```ts
hash.getSelectorFromName('transfer'); // entrypoint selector
hash.starknetKeccak('EventName'); // event key (bigint)
stark.randomStarkPrivateKey(); // a Stark private key
stark.randomFelt(); // a salt or a nonce
parseUnits('1.5', 18); // 1500000000000000000n — a token amount typed by a user
formatUnits(1500000000000000000n, 18); // '1.5'
encode.addHexPrefix / removeHexPrefix;
num.toHex(bn);
num.toBigInt(x);
num.hexToDecimalString(h);
CairoBytes31 / CairoByteArray / byteArray / cairo / uint256; // see calldata.md
```

## Version compatibility (node RPC spec ↔ starknet.js)

| RPC spec | starknet.js          |
| -------- | -------------------- |
| 0.7.x    | v6 / v7              |
| 0.8.x    | v7 / v8              |
| 0.9.x    | v8 / v9 / v10 / v11  |
| 0.10.0   | v9 / v10 / v11       |
| 0.10.2   | v10 (≥ 10.0.0) / v11 |
| 0.10.3   | v10 (≥ 10.1.0) / v11 |
| 0.10.4   | v10 (≥ 10.8.0) / v11 |
| 0.10.5   | v11 (≥ 11.7.0)       |

Starknet ≥ 0.14: V3-only transactions, pre-confirmed block state, mandatory tips.

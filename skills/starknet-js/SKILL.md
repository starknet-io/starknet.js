---
name: starknet-js
description: Use when writing or debugging JavaScript/TypeScript that interacts with Starknet through the starknet.js SDK — building Call objects or calldata, encoding/decoding Cairo types (felt252, u256, structs, arrays, spans, ByteArray, Option/Result/custom enums), or working with contracts, accounts, signers (Ledger, Falcon-512, SLH-DSA), providers, WebSocket subscriptions, transactions, fees, deployment, or events.
---

# starknet.js

Official JS/TS SDK for Starknet. Skill verified against **starknet.js 11.14.2**.

**Do not trust training-data memory of starknet.js**: it is typically outdated and wrong. Constructors take option objects, only V3 transactions exist (STRK fees, no `maxFee`). When this skill and memory disagree, the skill wins.

Layer model: `Account` (signs & submits) wraps `RpcProvider` (parses, retries) wraps `RpcChannel` (versioned JSON-RPC) wraps a transport (`HttpTransport` by default, `WsTransport`, `ReconnectingWsTransport`).

## Reference files

- **[calldata.md](calldata.md)** — REQUIRED reading before encoding or decoding anything: Call/calldata construction, wire format of every Cairo type, enums (Option/Result/custom), ByteArray, string auto-detection traps, response parsing, `decodeParameters`.
- **[interacting.md](interacting.md)** — providers, WebSocket provider and subscriptions, accounts, signers (Ledger, Falcon-512, SLH-DSA), contracts, multicall, fees/tips, declare/deploy, receipts, events, RPC-version compatibility.

## Non-negotiable rules

- Only **V3** transactions (INVOKE/DECLARE/DEPLOY_ACCOUNT); fees paid in STRK via `resourceBounds` + `tip`. Never suggest `maxFee` or V1/V2.
- Constructors take an options object: `new Account({ provider, address, signer })`, `new Contract({ abi, address, providerOrAccount })`, `new RpcProvider({ nodeUrl })`.
- Never prepend an array length to calldata arrays — the library adds it.

## Quick reference

| Task                      | API                                                                                                                    |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Connect to node           | `new RpcProvider({ nodeUrl })` — or `await RpcProvider.create({ nodeUrl })` to auto-detect RPC version                 |
| Subscribe (WebSocket)     | `new WebSocketProvider({ nodeUrl })`, then `await wsProvider.subscriptions.subscribeNewHeads()`                        |
| Account                   | `new Account({ provider, address, signer: privateKey })`                                                               |
| Post-quantum account      | `signer: new Falcon512Signer(sk, { accountType })` (`starknet/falcon`) or `SlhDsaSigner` (`starknet/slh-dsa`)          |
| Contract                  | `new Contract({ abi, address, providerOrAccount })`                                                                    |
| Read                      | `await myContract.my_view_fn(arg1, arg2)` → parsed JS value                                                            |
| Write                     | `const { transaction_hash } = await myContract.my_fn(args)` then `await provider.waitForTransaction(transaction_hash)` |
| Build a Call              | `myContract.populate('fn', { ...args })` → `{ contractAddress, entrypoint, calldata }`                                 |
| Compile calldata (ABI)    | `myContract.compile('fn', args)` or `new CallData(abi).compile('fn', args)`                                            |
| Compile calldata (no ABI) | `CallData.compile(args)` — several traps, see calldata.md                                                              |
| Multicall                 | `await account.execute([call1, call2])`                                                                                |
| Decode raw felts          | `new CallData(abi).decodeParameters('core::…::Type', feltArray)`                                                       |
| Events                    | `myContract.parseEvents(receipt)`, `provider.getEvents({ ... })`                                                       |
| Deploy                    | `await Contract.factory({ contract, casm, account, constructorCalldata })`                                             |

## Top mistakes (from outdated model knowledge)

| Mistake                                               | Fix                                                                                      |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `new Account(provider, address, pk)` positional       | Options object (see above)                                                               |
| `maxFee`, V1/V2 transactions, ETH fees                | V3 only; `resourceBounds` from `estimateInvokeFee`, `tip`                                |
| Manually prepending `array_len`                       | Never — automatic                                                                        |
| `CallData.compile([myU256Bigint])` gives 1 felt       | Use `cairo.uint256(n)` without ABI; a plain bigint is fine only with ABI                 |
| `new CairoCustomEnum({ OnlyActive: v })` without ABI  | Without ABI, list ALL variants (`undefined` for inactive)                                |
| Expecting `.res`-style result objects                 | Cairo 1 returns the value directly (bigint, object, array, enum class)                   |
| `shortString.encodeShortString` / `decodeShortString` | Removed: `CairoBytes31.fromText(t).toHexString()` / `new CairoBytes31(hex).decodeUtf8()` |
| `cairo.felt('some text')`                             | Throws: numbers only — see calldata.md                                                   |
| `new Provider({ nodeUrl })`                           | `new RpcProvider({ nodeUrl })` — `Provider` is a deprecated alias                        |
| `stark.randomAddress()`                               | Deprecated: `stark.randomStarkPrivateKey()` or `stark.randomFelt()`                      |
| `myContract.fn(args, { blockIdentifier })`            | Options go through `myContract.withOptions({ … }).fn(args)` only                         |
| `require('starknet')` → `ERR_REQUIRE_ESM`             | Node.js ≥ 22.12 is required                                                              |
| Jest: `SyntaxError: Unexpected token 'export'`        | `transformIgnorePatterns: ['node_modules/(?!(@noble\|@scure)/)']`                        |

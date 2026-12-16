# Interface: PaymasterAccountMethods

Defined in: [src/plugins/paymaster/types/plugin.type.ts:14](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L14)

The SNIP-29 paymaster members that the paymaster plugin adds to an Account.

## Extended by

- [`Account`](../classes/Account.md)

## Properties

### paymaster

> **paymaster**: [`PaymasterInterface`](../classes/PaymasterInterface.md)

Defined in: [src/plugins/paymaster/types/plugin.type.ts:19](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L19)

The paymaster service of the account. The paymaster methods read it at each call, so you can
replace it after the account is created.

## Methods

### buildPaymasterTransaction()

> **buildPaymasterTransaction**(`calls`, `paymasterDetails`): `Promise`\<[`PreparedTransaction`](../type-aliases/PreparedTransaction.md)\>

Defined in: [src/plugins/paymaster/types/plugin.type.ts:36](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L36)

Build a transaction for paymaster execution

#### Parameters

##### calls

[`Call`](../type-aliases/Call.md)[]

Array of calls to be sponsored

##### paymasterDetails

[`PaymasterDetails`](PaymasterDetails.md)

Paymaster configuration

#### Returns

`Promise`\<[`PreparedTransaction`](../type-aliases/PreparedTransaction.md)\>

Prepared transaction with typed data for signing

#### Example

```typescript
const prepared = await account.buildPaymasterTransaction(
  calls,
  { feeMode: { mode: 'default', gasToken: ETH_ADDRESS } }
);
```

***

### estimatePaymasterTransactionFee()

> **estimatePaymasterTransactionFee**(`calls`, `paymasterDetails`): `Promise`\<[`PaymasterFeeEstimate`](../type-aliases/PaymasterFeeEstimate.md)\>

Defined in: [src/plugins/paymaster/types/plugin.type.ts:63](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L63)

Estimate fees for a paymaster-sponsored transaction

#### Parameters

##### calls

[`Call`](../type-aliases/Call.md)[]

Array of calls to be sponsored
- .contractAddress - Target contract address
- .entrypoint - Function to invoke
- .calldata - Function parameters

##### paymasterDetails

[`PaymasterDetails`](PaymasterDetails.md)

Paymaster configuration
- .feeMode - Sponsorship mode: 'sponsored' or gas token
- .deploymentData - Account deployment data if needed
- .timeBounds - Valid execution time window

#### Returns

`Promise`\<[`PaymasterFeeEstimate`](../type-aliases/PaymasterFeeEstimate.md)\>

Fee estimates in both STRK and gas token

#### Example

```typescript
const fees = await account.estimatePaymasterTransactionFee(
  [{ contractAddress, entrypoint, calldata }],
  { feeMode: { mode: 'sponsored' } }
);
```

***

### preparePaymasterTransaction()

> **preparePaymasterTransaction**(`preparedTransaction`, `calls`, `paymasterDetails`, `maxFeeInGasToken?`): `Promise`\<[`ExecutableUserTransaction`](../type-aliases/ExecutableUserTransaction.md)\>

Defined in: [src/plugins/paymaster/types/plugin.type.ts:92](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L92)

Signs a transaction prepared by the paymaster, after checking it is safe to sign. The safety
check needs the calls and the fee details the user actually requested, so a caller that uses
this low-level method directly must pass them, the same way `executePaymasterTransaction`
does.

#### Parameters

##### preparedTransaction

[`PreparedTransaction`](../type-aliases/PreparedTransaction.md)

the transaction returned by the paymaster.

##### calls

[`Call`](../type-aliases/Call.md)[]

the calls the user requested.

##### paymasterDetails

[`PaymasterDetails`](PaymasterDetails.md)

the fee mode and related paymaster details.

##### maxFeeInGasToken?

[`BigNumberish`](../type-aliases/BigNumberish.md)

optional user-approved ceiling on the gas-token fee.

#### Returns

`Promise`\<[`ExecutableUserTransaction`](../type-aliases/ExecutableUserTransaction.md)\>

The transaction to send to the paymaster, with the signed typed data.

#### Example

```typescript
const prepared = await account.buildPaymasterTransaction(calls, paymasterDetails);
const executable = await account.preparePaymasterTransaction(
  prepared,
  calls,
  paymasterDetails
);
const { transaction_hash } = await account.paymaster.executeTransaction(
  executable,
  prepared.parameters
);
```

***

### executePaymasterTransaction()

> **executePaymasterTransaction**(`calls`, `paymasterDetails`, `maxFeeInGasToken?`): `Promise`\<\{ `transaction_hash`: `string`; \}\>

Defined in: [src/plugins/paymaster/types/plugin.type.ts:122](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L122)

Execute a paymaster-sponsored transaction

#### Parameters

##### calls

[`Call`](../type-aliases/Call.md)[]

Array of calls to execute

##### paymasterDetails

[`PaymasterDetails`](PaymasterDetails.md)

Paymaster configuration
- .feeMode - 'sponsored' or gas token payment
- .deploymentData - Deploy account if needed
- .timeBounds - Execution validity window (UNIX timestamps)

##### maxFeeInGasToken?

[`BigNumberish`](../type-aliases/BigNumberish.md)

Maximum acceptable fee in gas token

#### Returns

`Promise`\<\{ `transaction_hash`: `string`; \}\>

Transaction hash if successful

#### Throws

If gas token price exceeds maxFeeInGasToken

#### Throws

If transaction parameters are modified by paymaster

#### Example

```typescript
const txHash = await account.executePaymasterTransaction(
  calls,
  { feeMode: { mode: 'sponsored' }, timeBounds: { executeBefore: Date.now()/1000 + 3600 } },
  maxFeeETH
);
```

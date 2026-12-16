# Interface: RpcTypeToMessageMap

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:10

Maps each RPC message type to its corresponding parameters and result type.

## Properties

### wallet\_getPermissions

> **wallet\_getPermissions**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:15

Get permissions from the wallet.

#### params?

> `optional` **params?**: [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: \[\] \| `"accounts"`[]

#### errors

> **errors**: [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Returns

An array of permissions.

***

### wallet\_requestAccounts

> **wallet\_requestAccounts**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:25

Request active accounts from the wallet.

#### params?

> `optional` **params?**: [`RequestAccountsParameters`](RequestAccountsParameters.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: `string`[]

#### errors

> **errors**: [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

Optional parameters for requesting accounts.

#### Returns

An array of account addresses as strings.

***

### wallet\_watchAsset

> **wallet\_watchAsset**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:35

Watch an asset in the wallet.

#### params

> **params**: [`WatchAssetParameters`](WatchAssetParameters.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: `boolean`

#### errors

> **errors**: [`NOT_ERC20`](NOT_ERC20.md) \| [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

The parameters required to watch an asset.

#### Returns

A boolean indicating if the operation was successful.

***

### wallet\_addStarknetChain

> **wallet\_addStarknetChain**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:45

Add a new Starknet chain to the wallet.

#### params

> **params**: [`AddStarknetChainParameters`](AddStarknetChainParameters.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: `boolean`

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

The parameters required to add a new chain.

#### Returns

A boolean indicating if the operation was successful.

***

### wallet\_switchStarknetChain

> **wallet\_switchStarknetChain**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:55

Switch the current Starknet chain in the wallet.

#### params

> **params**: [`SwitchStarknetChainParameters`](SwitchStarknetChainParameters.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: `boolean`

#### errors

> **errors**: [`UNLISTED_NETWORK`](UNLISTED_NETWORK.md) \| [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`CHAIN_ID_NOT_SUPPORTED`](CHAIN_ID_NOT_SUPPORTED.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

The parameters required to switch chains.

#### Returns

A boolean indicating if the operation was successful.

***

### wallet\_requestChainId

> **wallet\_requestChainId**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:64

Request the current chain ID from the wallet.

#### params?

> `optional` **params?**: [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: `string`

#### errors

> **errors**: [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Returns

The current Starknet chain ID.

***

### wallet\_deploymentData

> **wallet\_deploymentData**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:73

Get deployment data for a contract.

#### params?

> `optional` **params?**: [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: [`AccountDeploymentData`](AccountDeploymentData.md)

#### errors

> **errors**: [`ACCOUNT_ALREADY_DEPLOYED`](ACCOUNT_ALREADY_DEPLOYED.md) \| [`DEPLOYMENT_DATA_NOT_AVAILABLE`](DEPLOYMENT_DATA_NOT_AVAILABLE.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Returns

The deployment data result.

***

### wallet\_addInvokeTransaction

> **wallet\_addInvokeTransaction**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:83

Add an invoke transaction to the wallet.

#### params

> **params**: [`AddInvokeTransactionParameters`](AddInvokeTransactionParameters.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: [`AddInvokeTransactionResult`](AddInvokeTransactionResult.md)

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

The parameters required for the invoke transaction.

#### Returns

The result of adding the invoke transaction.

***

### wallet\_addDeclareTransaction

> **wallet\_addDeclareTransaction**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:93

Add a declare transaction to the wallet.

#### params

> **params**: [`AddDeclareTransactionParameters`](AddDeclareTransactionParameters.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: [`AddDeclareTransactionResult`](AddDeclareTransactionResult.md)

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

The parameters required for the declare transaction.

#### Returns

The result of adding the declare transaction.

***

### wallet\_signTypedData

> **wallet\_signTypedData**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:103

Sign typed data using the wallet.

#### params

> **params**: [`TypedData`](TypedData.md) & [`ApiVersionRequest`](ApiVersionRequest.md)

#### result

> **result**: [`SIGNATURE`](../type-aliases/SIGNATURE.md)

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params**

The typed data to sign.

#### Returns

An array of signatures as strings.

***

### wallet\_supportedSpecs

> **wallet\_supportedSpecs**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:112

Get the list of supported RPC specification versions.

#### params?

> `optional` **params?**: `undefined`

#### result

> **result**: [`SpecVersion`](../type-aliases/SpecVersion.md)[]

#### Returns

An array of supported specification strings.

***

### wallet\_supportedWalletApi

> **wallet\_supportedWalletApi**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:121

Returns a list of wallet api versions compatible with the wallet.
Notice this might be different from Starknet JSON-RPC spec

#### params?

> `optional` **params?**: `undefined`

#### result

> **result**: [`API_VERSION`](../type-aliases/API_VERSION.md)[]

#### Returns

An array of supported wallet api versions.

***

### wallet\_strk20InvokeTransaction

> **wallet\_strk20InvokeTransaction**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:140

Submit a transaction containing STRK20 privacy protocol actions. Submits one
or more STRK20 actions (register, deposit, withdraw, private transfer, invoke,
shadow account invoke) as a single atomic transaction. The wallet shows an
approval UI and may take significantly longer than wallet_addInvokeTransaction
because SNIP-36 ZK proof generation is required; the dapp must tolerate
long-running calls. For actions other than register, the wallet adds the fee
action itself: a withdraw action covering the paymaster fee required to
submit, on top of the actions the dapp supplies. A register action must be
the only action in a request; INVALID_REQUEST_PAYLOAD is returned otherwise,
or if the account is already registered. Requests without a register action
require a registered account; otherwise NOT_REGISTERED is returned.

#### params

> **params**: `object`

##### params.actions

> **actions**: [`STRK20_ACTION`](../type-aliases/STRK20_ACTION.md)[]

##### params.api\_version?

> `optional` **api\_version?**: [`API_VERSION`](../type-aliases/API_VERSION.md)

#### result

> **result**: `object`

##### result.transaction\_hash

> **transaction\_hash**: `string`

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`NOT_REGISTERED`](NOT_REGISTERED.md) \| [`INSUFFICIENT_PRIVATE_BALANCE`](INSUFFICIENT_PRIVATE_BALANCE.md) \| [`PRIVACY_LEAK`](PRIVACY_LEAK.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params.actions**

An ordered list of STRK20 actions to execute atomically (min 1).

#### Returns

The transaction hash.

***

### wallet\_strk20PrepareInvoke

> **wallet\_strk20PrepareInvoke**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:167

Build the Starknet call (and SNIP-36 ZK proof) for a STRK20 transaction
without submitting it. The dapp submits the returned call itself. The wallet
supplies the viewing key and the user's private state (channels, notes); the
dapp only describes the actions. The wallet does not add a fee withdrawal
action — the fee belongs to whoever submits, so the dapp covers it (for
instance through its own paymaster). When `simulate` is true the wallet skips the
expensive, state-revealing proof generation and returns the call with an empty
proof — same shape, but NOT submittable on-chain (use for fee estimation / UI
previews). A register action must be the only action in the request;
INVALID_REQUEST_PAYLOAD is returned otherwise, or if the account is already
registered. Requests without a register action require a registered account;
otherwise NOT_REGISTERED is returned.

#### params

> **params**: `object`

##### params.actions

> **actions**: [`STRK20_ACTION`](../type-aliases/STRK20_ACTION.md)[]

##### params.simulate?

> `optional` **simulate?**: `boolean`

##### params.api\_version?

> `optional` **api\_version?**: [`API_VERSION`](../type-aliases/API_VERSION.md)

#### result

> **result**: [`STRK20_CALL_AND_PROOF`](../type-aliases/STRK20_CALL_AND_PROOF.md)

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`NOT_REGISTERED`](NOT_REGISTERED.md) \| [`INSUFFICIENT_PRIVATE_BALANCE`](INSUFFICIENT_PRIVATE_BALANCE.md) \| [`PRIVACY_LEAK`](PRIVACY_LEAK.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params.actions**

An ordered list of STRK20 actions to bundle (min 1).

#### Param

**params.simulate**

If true, skip proof generation and return an empty proof. Defaults to false.

#### Returns

The assembled call and proof (proof fields are empty when simulate is true).

***

### wallet\_strk20Balances

> **wallet\_strk20Balances**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:185

Query the user's private balances for a list of tokens, or for all shielded
tokens. Returns the private balance held inside the pool for each requested
token address; an empty array returns balances of all shielded tokens the
wallet holds. NOT_REGISTERED if the user is not registered.

#### params

> **params**: `object`

##### params.tokens

> **tokens**: `string`[]

Token addresses to query. Pass an empty array to return balances of all shielded tokens in the privacy pool.

##### params.valid\_until?

> `optional` **valid\_until?**: `number`

Requested expiry of the balance-read authorization, as a Unix timestamp in seconds. When omitted, the wallet applies its own default window.

##### params.api\_version?

> `optional` **api\_version?**: [`API_VERSION`](../type-aliases/API_VERSION.md)

#### result

> **result**: [`STRK20_BALANCE_ENTRY`](../../../../type-aliases/STRK20_BALANCE_ENTRY.md)[]

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`NOT_REGISTERED`](NOT_REGISTERED.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params.tokens**

Token addresses to query; an empty array returns all shielded tokens.

#### Param

**params.valid\_until**

Expiry of the balance-read authorization, as a Unix timestamp in seconds; if omitted, the wallet applies its own default window.

#### Returns

Balance per token.

***

### wallet\_strk20ShadowAccountCommitment

> **wallet\_strk20ShadowAccountCommitment**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/methods.d.ts:213

Compute the commitment for a dapp's STRK20 shadow accounts. The commitment
is computed locally by the wallet from the user's private state; no
transaction is sent. When `nonce` is given, returns the full commitment for
that single shadow account: hash(partial_commitment, nonce); each nonce maps
to a distinct, deterministic shadow account for the user + dapp. When
`nonce` is omitted, returns the partial (nonce-independent) commitment:
hash(identity_key, dapp_name), where identity_key is derived from the user,
their viewing key, and the shadow account anonymizer address. The partial
commitment is shared by every shadow account the user derives for this dapp,
so it can be published once to let a dapp recognize all of the user's shadow
accounts without learning any individual nonce. NOT_REGISTERED if the user
is not registered.

#### params

> **params**: `object`

##### params.dapp\_name

> **dapp\_name**: `string`

##### params.nonce?

> `optional` **nonce?**: `string`

##### params.api\_version?

> `optional` **api\_version?**: [`API_VERSION`](../type-aliases/API_VERSION.md)

#### result

> **result**: `string`

#### errors

> **errors**: [`USER_REFUSED_OP`](USER_REFUSED_OP.md) \| [`INVALID_REQUEST_PAYLOAD`](INVALID_REQUEST_PAYLOAD.md) \| [`NOT_REGISTERED`](NOT_REGISTERED.md) \| [`API_VERSION_NOT_SUPPORTED`](API_VERSION_NOT_SUPPORTED.md) \| [`UNKNOWN_ERROR`](UNKNOWN_ERROR.md)

#### Param

**params.dapp\_name**

The dapp that scopes the shadow account(s).

#### Param

**params.nonce**

The shadow account nonce; each nonce selects a distinct shadow account for this user + dapp. When omitted, the partial commitment is returned instead.

#### Returns

The shadow account commitment: hash(partial_commitment, nonce) when `nonce` was given, otherwise the partial commitment hash(identity_key, dapp_name).

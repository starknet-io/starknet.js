# Class: WalletAccountV5

Defined in: [src/wallet/accountV5.ts:66](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L66)

Account that lets a browser wallet sign and send the transactions, using get-starknet v5.

The private key stays in the wallet. Reads go to the RPC node of the provider, writes go to
the wallet. It works only in a DAPP, not in a Node.js script.
For a new DAPP, use [WalletAccountV6](WalletAccountV6.md) (get-starknet v6) instead.

Create it with [WalletAccountV5.connect](#connect). The address and the chain ID follow the
wallet automatically when the user changes them.

## Example

```typescript
import { createStore } from '@starknet-io/get-starknet-discovery'; // v5.0.0 min
const [selectedWallet] = createStore().getWallets(); // let the user choose in your own UI
const myWalletAccount = await WalletAccountV5.connect(
  { nodeUrl: 'https://api.zan.top/public/starknet-sepolia/rpc/v0_10' },
  selectedWallet
);
const result = await myWalletAccount.execute(myCall);
// result = { transaction_hash: '0x...' }
```

## Extends

- [`Account`](Account.md)

## Extended by

- [`WalletAccountV6`](WalletAccountV6.md)

## Constructors

### Constructor

> **new WalletAccountV5**(`options`): `WalletAccountV5`

Defined in: [src/wallet/accountV5.ts:94](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L94)

Prefer [WalletAccountV5.connect](#connect): it also asks the wallet for the address.

#### Parameters

##### options

`WalletAccountV5Options`

The provider, the wallet, the account address, and
optionally the Cairo version and the paymaster.

#### Returns

`WalletAccountV5`

#### Example

```typescript
const myWalletAccount = new WalletAccountV5({
  provider: { nodeUrl: 'https://api.zan.top/public/starknet-sepolia/rpc/v0_10' },
  walletProvider: selectedWallet,
  address: '0x...', // an address that the user already allowed in the wallet
});
```

#### Overrides

[`Account`](Account.md).[`constructor`](Account.md#constructor)

## Properties

### walletProvider

> **walletProvider**: `WalletWithStarknetFeatures`

Defined in: [src/wallet/accountV5.ts:67](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L67)

***

### provider

> **provider**: [`RpcProvider`](RpcProvider.md)

Defined in: [src/account/default.ts:104](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L104)

Provider instance for blockchain interaction

#### Inherited from

[`Account`](Account.md).[`provider`](Account.md#provider)

***

### signer

> **signer**: [`SignerInterface`](SignerInterface.md)

Defined in: [src/account/default.ts:106](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L106)

Signer instance for signing transactions and messages

#### Inherited from

[`Account`](Account.md).[`signer`](Account.md#signer)

***

### address

> **address**: `string`

Defined in: [src/account/default.ts:108](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L108)

The address of the account contract on Starknet

#### Inherited from

[`Account`](Account.md).[`address`](Account.md#address)

***

### cairoVersion

> **cairoVersion**: [`CairoVersion`](../type-aliases/CairoVersion.md)

Defined in: [src/account/default.ts:112](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L112)

Cairo version of the account contract implementation

#### Inherited from

[`Account`](Account.md).[`cairoVersion`](Account.md#cairoversion)

***

### transactionVersion

> `readonly` **transactionVersion**: `"0x3"`

Defined in: [src/account/default.ts:114](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L114)

#### Inherited from

[`Account`](Account.md).[`transactionVersion`](Account.md#transactionversion)

***

### deployer

> **deployer**: [`Deployer`](Deployer.md)

Defined in: [src/account/default.ts:116](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L116)

Optional deployer instance for custom contract deployment logic

#### Default

```ts
Uses default UDC (Universal Deployer Contract) if not specified
```

#### Inherited from

[`Account`](Account.md).[`deployer`](Account.md#deployer)

***

### defaultTipType

> **defaultTipType**: [`TipType`](../type-aliases/TipType.md)

Defined in: [src/account/default.ts:118](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L118)

#### Inherited from

[`Account`](Account.md).[`defaultTipType`](Account.md#defaulttiptype)

***

### accountPluginManager

> `readonly` **accountPluginManager**: [`PluginManager`](PluginManager.md)

Defined in: [src/account/default.ts:121](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L121)

**`Internal`**

Account-level plugin management

#### Inherited from

[`Account`](Account.md).[`accountPluginManager`](Account.md#accountpluginmanager)

***

### deploySelf

> **deploySelf**: (`contractPayload`, `details`) => `Promise`\<[`DeployContractResponse`](../interfaces/DeployContractResponse.md)\>

Defined in: [src/account/default.ts:608](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L608)

Deploy the account contract itself on Starknet

#### Parameters

##### contractPayload

[`DeployAccountContractPayload`](../type-aliases/DeployAccountContractPayload.md) & `object`

Account deployment configuration
- .classHash - Account contract class hash
- .constructorCalldata - Constructor parameters
- .addressSalt - Salt for address generation
- .contractAddress - Pre-computed address
- .abi - Abi of the account contract (optional): the constructor calldata is checked against it

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

#### Returns

`Promise`\<[`DeployContractResponse`](../interfaces/DeployContractResponse.md)\>

Deployment transaction hash and contract address

#### Remarks

Used for deploying the account contract when using a pre-funded address

#### Example

```typescript
const deployment = await account.deployAccount({
  classHash: accountClassHash,
  constructorCalldata: { publicKey: pubKey },
  addressSalt: pubKey
});
```

#### Inherited from

[`Account`](Account.md).[`deploySelf`](Account.md#deployself)

***

### paymaster

> **paymaster**: [`PaymasterInterface`](PaymasterInterface.md)

Defined in: [src/plugins/paymaster/types/plugin.type.ts:19](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L19)

The paymaster service of the account. The paymaster methods read it at each call, so you can
replace it after the account is created.

#### Inherited from

[`Account`](Account.md).[`paymaster`](Account.md#paymaster)

## Methods

### connect()

> `static` **connect**(`provider`, `walletProvider`, `cairoVersion?`, `paymaster?`, `silentMode?`): `Promise`\<`WalletAccountV5`\>

Defined in: [src/wallet/accountV5.ts:353](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L353)

Connect to a wallet, and create the account of the address that the user selected in it.

The wallet asks the user to allow this DAPP. If the user refuses, there is no error: the
account is created with an `undefined` address.

#### Parameters

##### provider

[`ProviderInterface`](ProviderInterface.md) \| [`ProviderOptions`](../interfaces/ProviderOptions.md)

The provider used to read Starknet,
or its options (e.g. `{ nodeUrl }`).

##### walletProvider

`WalletWithStarknetFeatures`

The wallet selected by the user
(get-starknet v5).

##### cairoVersion?

[`CairoVersion`](../type-aliases/CairoVersion.md)

Cairo version of the account. Optional: detected if
not provided.

##### paymaster?

[`PaymasterOptions`](../interfaces/PaymasterOptions.md) \| [`PaymasterInterface`](PaymasterInterface.md)

The paymaster to use with this
account.

##### silentMode?

`boolean` = `false`

true: no window; it works only if the user already
allowed this DAPP.

#### Returns

`Promise`\<`WalletAccountV5`\>

The account.

#### Example

```typescript
const myWalletAccount = await WalletAccountV5.connect(
  { nodeUrl: 'https://api.zan.top/public/starknet-sepolia/rpc/v0_10' },
  selectedWallet
);
// With a paymaster. The parameters are positional, so cairoVersion must be given:
const myPaymasterAccount = await WalletAccountV5.connect(
  myProvider,
  selectedWallet,
  undefined, // cairoVersion: detected
  myPaymasterRpc
);
```

***

### connectSilent()

> `static` **connectSilent**(`provider`, `walletProvider`, `cairoVersion?`, `paymaster?`): `Promise`\<`WalletAccountV5`\>

Defined in: [src/wallet/accountV5.ts:396](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L396)

Same as [WalletAccountV5.connect](#connect) with `silentMode` true: no window is shown, so it
works only if the user already allowed this DAPP (for example, to connect again after a
page reload). Otherwise, the account is created with an `undefined` address.

#### Parameters

##### provider

[`ProviderInterface`](ProviderInterface.md) \| [`ProviderOptions`](../interfaces/ProviderOptions.md)

The provider used to read Starknet,
or its options.

##### walletProvider

`WalletWithStarknetFeatures`

The wallet selected by the user.

##### cairoVersion?

[`CairoVersion`](../type-aliases/CairoVersion.md)

Cairo version of the account. Optional: detected if
not provided.

##### paymaster?

[`PaymasterOptions`](../interfaces/PaymasterOptions.md) \| [`PaymasterInterface`](PaymasterInterface.md)

The paymaster to use with this
account.

#### Returns

`Promise`\<`WalletAccountV5`\>

The account.

#### Example

```typescript
const myWalletAccount = await WalletAccountV5.connectSilent(myProvider, selectedWallet);
// myWalletAccount.address is undefined if this DAPP is not allowed yet
```

***

### onChange()

> **onChange**(`callback`): () => `void`

Defined in: [src/wallet/accountV5.ts:127](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L127)

Subscribe a callback to wallet account/network changes.

#### Parameters

##### callback

(`change`) => `void`

called on each change.

#### Returns

a function to unsubscribe this specific callback.

() => `void`

#### Example

```typescript
const unsubscribe = myWalletAccount.onChange((change) => {
  console.log('new address =', change.accounts?.[0]?.address);
});
// Later, to stop this callback only:
unsubscribe();
```

***

### unsubscribeChange()

> **unsubscribeChange**(): `void`

Defined in: [src/wallet/accountV5.ts:142](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L142)

Unsubscribe from all wallet events, including the callbacks registered through [onChange](#onchange).
To call before the instance is deleted.

#### Returns

`void`

#### Example

```typescript
// In the cleanup of a React effect, or before you stop using the instance:
myWalletAccount.unsubscribeChange();
```

***

### requestAccounts()

> **requestAccounts**(`silentMode?`): `Promise`\<`string`[]\>

Defined in: [src/wallet/accountV5.ts:161](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L161)

Ask the wallet for the addresses that the user allowed for this DAPP.

#### Parameters

##### silentMode?

`boolean` = `false`

false: the wallet can ask the user. true: no window;
only the addresses already allowed are returned.

#### Returns

`Promise`\<`string`[]\>

The allowed addresses.

#### Example

```typescript
const addresses = await myWalletAccount.requestAccounts();
// addresses = ['0x...']
```

***

### getPermissions()

> **getPermissions**(): `Promise`\<`"accounts"`[]\>

Defined in: [src/wallet/accountV5.ts:174](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L174)

Ask the wallet if this DAPP is allowed.

#### Returns

`Promise`\<`"accounts"`[]\>

`['accounts']` when the DAPP is allowed.

#### Example

```typescript
const permissions = await myWalletAccount.getPermissions();
// permissions = ['accounts']
```

***

### switchStarknetChain()

> **switchStarknetChain**(`chainId`): `Promise`\<`boolean`\>

Defined in: [src/wallet/accountV5.ts:188](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L188)

Ask the wallet to change its current network.

#### Parameters

##### chainId

`"0x534e5f4d41494e"` \| `"0x534e5f5345504f4c4941"`

The network to use.

#### Returns

`Promise`\<`boolean`\>

true if the wallet changed the network.

#### Example

```typescript
const changed = await myWalletAccount.switchStarknetChain(constants.StarknetChainId.SN_SEPOLIA);
// changed = true
```

***

### watchAsset()

> **watchAsset**(`asset`): `Promise`\<`boolean`\>

Defined in: [src/wallet/accountV5.ts:202](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L202)

Ask the wallet to display a token in its list.

#### Parameters

##### asset

`WatchAssetParameters`

The token to display.

#### Returns

`Promise`\<`boolean`\>

true if the token was added.

#### Example

```typescript
const added = await myWalletAccount.watchAsset({ type: 'ERC20', options: { address: tokenAddress } });
// added = true
```

***

### addStarknetChain()

> **addStarknetChain**(`chain`): `Promise`\<`boolean`\>

Defined in: [src/wallet/accountV5.ts:221](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L221)

Ask the wallet to add a custom Starknet network.

#### Parameters

##### chain

`AddStarknetChainParameters`

The network to add.

#### Returns

`Promise`\<`boolean`\>

true if the network was added.

#### Example

```typescript
const added = await myWalletAccount.addStarknetChain({
  id: 'my-devnet',
  chain_id: '0x534e5f5345504f4c4941',
  chain_name: 'My devnet',
  rpc_urls: ['http://127.0.0.1:5050/rpc'],
});
// added = true
```

***

### execute()

> **execute**(`calls`): `Promise`\<`AddInvokeTransactionResult`\>

Defined in: [src/wallet/accountV5.ts:238](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L238)

Ask the wallet to sign and send an invoke transaction. The wallet shows the calls to the
user and chooses the fee itself.

#### Parameters

##### calls

[`AllowArray`](../type-aliases/AllowArray.md)\<[`Call`](../type-aliases/Call.md)\>

The call(s) to execute.

#### Returns

`Promise`\<`AddInvokeTransactionResult`\>

The hash of the transaction.

#### Example

```typescript
const result = await myWalletAccount.execute(myContract.populate('increase', [10]));
// result = { transaction_hash: '0x...' }
```

#### Overrides

[`Account`](Account.md).[`execute`](Account.md#execute)

***

### declare()

> **declare**(`payload`): `Promise`\<`AddDeclareTransactionResult`\>

Defined in: [src/wallet/accountV5.ts:266](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L266)

Ask the wallet to sign and send a declare transaction (Cairo 1 contract).
The compiled class hash is required: give `casm`, or `compiledClassHash`.

#### Parameters

##### payload

[`DeclareContractPayload`](../type-aliases/DeclareContractPayload.md)

The contract to declare.

#### Returns

`Promise`\<`AddDeclareTransactionResult`\>

The hash of the transaction and the class hash.

#### Example

```typescript
const result = await myWalletAccount.declare({ contract: compiledSierra, casm: compiledCasm });
// result = { transaction_hash: '0x...', class_hash: '0x...' }
```

#### Overrides

[`Account`](Account.md).[`declare`](Account.md#declare)

***

### deploy()

> **deploy**(`payload`): `Promise`\<[`MultiDeployContractResponse`](../type-aliases/MultiDeployContractResponse.md)\>

Defined in: [src/wallet/accountV5.ts:297](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L297)

Deploy contract(s) with the Universal Deployer Contract (UDC). The wallet signs and sends
one invoke transaction.

#### Parameters

##### payload

[`UniversalDeployerContractPayload`](../type-aliases/UniversalDeployerContractPayload.md) \| [`UniversalDeployerContractPayload`](../type-aliases/UniversalDeployerContractPayload.md)[]

The
contract(s) to deploy.

#### Returns

`Promise`\<[`MultiDeployContractResponse`](../type-aliases/MultiDeployContractResponse.md)\>

The hash of the transaction, and the addresses
of the new contracts.

#### Example

```typescript
const result = await myWalletAccount.deploy({ classHash, constructorCalldata: [] });
// result = { transaction_hash: '0x...', contract_address: ['0x...'] }
```

#### Overrides

[`Account`](Account.md).[`deploy`](Account.md#deploy)

***

### signMessage()

> **signMessage**(`typedData`): `Promise`\<`SIGNATURE`\>

Defined in: [src/wallet/accountV5.ts:318](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/wallet/accountV5.ts#L318)

Ask the wallet to sign a SNIP-12 typed message.

#### Parameters

##### typedData

[`TypedData`](../Starknet.js-API/namespaces/RPC/interfaces/TypedData.md)

The message to sign.

#### Returns

`Promise`\<`SIGNATURE`\>

The signature, as an array of strings.

#### Example

```typescript
const signature = await myWalletAccount.signMessage(myTypedData);
// signature = ['0x...', '0x...']
```

#### Overrides

[`Account`](Account.md).[`signMessage`](Account.md#signmessage)

***

### getNonce()

> **getNonce**(`blockIdentifier?`): `Promise`\<`string`\>

Defined in: [src/account/default.ts:162](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L162)

Get the current nonce of the account

#### Parameters

##### blockIdentifier?

[`BlockIdentifier`](../type-aliases/BlockIdentifier.md)

Block to query nonce at (default: 'latest' tag)

#### Returns

`Promise`\<`string`\>

Account nonce as hex string

#### Example

```typescript
const nonce = await account.getNonce();
const historicalNonce = await account.getNonce('latest');
```

#### Inherited from

[`Account`](Account.md).[`getNonce`](Account.md#getnonce)

***

### getCairoVersion()

> **getCairoVersion**(`classHash?`): `Promise`\<[`CairoVersion`](../type-aliases/CairoVersion.md)\>

Defined in: [src/account/default.ts:181](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L181)

Retrieves the Cairo version from the network and sets `cairoVersion` if not already set in the constructor.

#### Parameters

##### classHash?

`string`

if provided detects Cairo version from classHash, otherwise from the account address

#### Returns

`Promise`\<[`CairoVersion`](../type-aliases/CairoVersion.md)\>

#### Inherited from

[`Account`](Account.md).[`getCairoVersion`](Account.md#getcairoversion)

***

### estimateInvokeFee()

> **estimateInvokeFee**(`calls`, `details?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/account/default.ts:191](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L191)

Estimate fee for executing an INVOKE transaction on Starknet

#### Parameters

##### calls

[`AllowArray`](../type-aliases/AllowArray.md)\<[`Call`](../type-aliases/Call.md)\>

Single call or array of calls to estimate fees for
- .contractAddress - The address of the contract to invoke
- .entrypoint - The function selector of the contract method
- .calldata - The serialized function parameters (defaults to [])

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Fee estimation including overall_fee and resourceBounds

#### Example

```typescript
const fee = await account.estimateInvokeFee({
  contractAddress: '0x123...',
  entrypoint: 'transfer',
  calldata: [recipient, amount]
});
```

#### Inherited from

[`Account`](Account.md).[`estimateInvokeFee`](Account.md#estimateinvokefee)

***

### estimateDeclareFee()

> **estimateDeclareFee**(`payload`, `details?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/account/default.ts:201](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L201)

Estimate fee for executing a DECLARE transaction on Starknet

#### Parameters

##### payload

[`DeclareContractPayload`](../type-aliases/DeclareContractPayload.md)

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Fee estimation including overall_fee and resourceBounds

#### Example

```typescript
const fee = await account.estimateDeclareFee({
  contract: compiledContract,
  casm: compiledCasm
});
```

#### Inherited from

[`Account`](Account.md).[`estimateDeclareFee`](Account.md#estimatedeclarefee)

***

### estimateAccountDeployFee()

> **estimateAccountDeployFee**(`contractPayload`, `details?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/account/default.ts:222](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L222)

Estimate fee for executing a DEPLOY_ACCOUNT transaction on Starknet

#### Parameters

##### contractPayload

[`DeployAccountContractPayload`](../type-aliases/DeployAccountContractPayload.md) & `object`

Account deployment payload
- .classHash - Class hash of the account contract
- .constructorCalldata - Constructor parameters
- .contractAddress - Pre-computed account address
- .addressSalt - Salt for address generation
- .abi - Abi of the account contract (optional): the constructor calldata is checked against it

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Fee estimation including overall_fee and resourceBounds

#### Example

```typescript
const fee = await account.estimateAccountDeployFee({
  classHash: accountClassHash,
  constructorCalldata: { publicKey },
  addressSalt: publicKey
});
```

#### Inherited from

[`Account`](Account.md).[`estimateAccountDeployFee`](Account.md#estimateaccountdeployfee)

***

### estimateDeployFee()

> **estimateDeployFee**(`payload`, `details?`): `Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Defined in: [src/account/default.ts:257](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L257)

Estimate fee for deploying contract(s) through the Universal Deployer Contract (UDC)

#### Parameters

##### payload

[`UniversalDeployerContractPayload`](../type-aliases/UniversalDeployerContractPayload.md) \| [`UniversalDeployerContractPayload`](../type-aliases/UniversalDeployerContractPayload.md)[]

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

#### Returns

`Promise`\<[`EstimateFeeResponseOverhead`](../type-aliases/EstimateFeeResponseOverhead.md)\>

Fee estimation for the deployment transaction

#### Example

```typescript
const fee = await account.estimateDeployFee({
  classHash: contractClassHash,
  constructorCalldata: [param1, param2],
  unique: true
});
```

#### Inherited from

[`Account`](Account.md).[`estimateDeployFee`](Account.md#estimatedeployfee)

***

### estimateFeeBulk()

> **estimateFeeBulk**(`invocations`, `details?`): `Promise`\<[`EstimateFeeBulk`](../type-aliases/EstimateFeeBulk.md)\>

Defined in: [src/account/default.ts:265](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L265)

Estimate fees for executing multiple transactions in a single request

#### Parameters

##### invocations

[`Invocations`](../type-aliases/Invocations.md)

Array of transactions to estimate
- .type - Transaction type: DECLARE, DEPLOY, INVOKE, DEPLOY_ACCOUNT
- .payload - Transaction-specific payload

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

Optional details for fee estimation

#### Returns

`Promise`\<[`EstimateFeeBulk`](../type-aliases/EstimateFeeBulk.md)\>

Array of fee estimations for each transaction

#### Example

```typescript
const fees = await account.estimateFeeBulk([
  { type: 'INVOKE', payload: { contractAddress, entrypoint, calldata } },
  { type: 'DECLARE', payload: { contract, casm } }
]);
```

#### Inherited from

[`Account`](Account.md).[`estimateFeeBulk`](Account.md#estimatefeebulk)

***

### simulateTransaction()

> **simulateTransaction**(`invocations`, `details?`): `Promise`\<[`SimulateTransactionOverheadResponse`](../type-aliases/SimulateTransactionOverheadResponse.md)\>

Defined in: [src/account/default.ts:295](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L295)

#### Parameters

##### invocations

[`Invocations`](../type-aliases/Invocations.md)

##### details?

[`SimulateTransactionDetails`](../type-aliases/SimulateTransactionDetails.md) = `{}`

#### Returns

`Promise`\<[`SimulateTransactionOverheadResponse`](../type-aliases/SimulateTransactionOverheadResponse.md)\>

#### Inherited from

[`Account`](Account.md).[`simulateTransaction`](Account.md#simulatetransaction)

***

### getSignedTransaction()

> **getSignedTransaction**(`transactions`, `transactionsDetail?`): `Promise`\<[`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/type-aliases/INVOKE_TXN_V3.md)\>

Defined in: [src/account/default.ts:430](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L430)

Build a signed INVOKE_TXN_V3 transaction without submitting it to the network.

Produces a fully signed transaction object that can be inspected, stored,
or submitted later via `provider.channel.sendTransaction()`.
Main usage is to send a virtual transaction to a proof server.
Fees are estimated automatically if not provided.

#### Parameters

##### transactions

[`AllowArray`](../type-aliases/AllowArray.md)\<[`Call`](../type-aliases/Call.md)\>

Single call or array of calls to include in the transaction

##### transactionsDetail?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

Transaction execution options

#### Returns

`Promise`\<[`INVOKE_TXN_V3`](../Starknet.js-API/namespaces/RPC/type-aliases/INVOKE_TXN_V3.md)\>

A fully signed `RPC.INVOKE_TXN_V3` object, ready to broadcast

#### Remarks

- Unlike `execute()`, this method does **not** submit the transaction ; the account nonce is unchanged after the call.
- The `afterExecute` plugin hook is intentionally **not** triggered.
- The returned object can be broadcast with `provider.channel.sendTransaction()`.

#### Example

```typescript
const signedTx = await account.getSignedTransaction(
  { contractAddress: erc20Address, entrypoint: 'transfer', calldata: [recipient, amount, 0] }
);
```

#### Inherited from

[`Account`](Account.md).[`getSignedTransaction`](Account.md#getsignedtransaction)

***

### declareIfNot()

> **declareIfNot**(`payload`, `transactionsDetail?`): `Promise`\<\{ `class_hash`: `string`; `transaction_hash`: `string`; \}\>

Defined in: [src/account/default.ts:464](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L464)

First check if contract is already declared, if not declare it
If contract already declared returned transaction_hash is ''.
Method will pass even if contract is already declared

A given `classHash` is used as is to look for the class on the node, without being checked
against `contract`, to save time.

#### Parameters

##### payload

[`DeclareContractPayload`](../type-aliases/DeclareContractPayload.md)

##### transactionsDetail?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

(optional)

#### Returns

`Promise`\<\{ `class_hash`: `string`; `transaction_hash`: `string`; \}\>

#### Inherited from

[`Account`](Account.md).[`declareIfNot`](Account.md#declareifnot)

***

### deployContract()

> **deployContract**(`payload`, `details?`): `Promise`\<[`DeployContractUDCResponse`](../type-aliases/DeployContractUDCResponse.md)\>

Defined in: [src/account/default.ts:547](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L547)

Deploy and wait for a contract deployment to complete

#### Parameters

##### payload

[`UniversalDeployerContractPayload`](../type-aliases/UniversalDeployerContractPayload.md) \| [`UniversalDeployerContractPayload`](../type-aliases/UniversalDeployerContractPayload.md)[]

Deployment configuration(s)

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) & [`waitForTransactionOptions`](../type-aliases/waitForTransactionOptions.md) = `{}`

Transaction execution options

#### Returns

`Promise`\<[`DeployContractUDCResponse`](../type-aliases/DeployContractUDCResponse.md)\>

Deployment result with contract address and UDC event details

#### Remarks

This method waits for transaction confirmation before returning

#### Example

```typescript
const result = await account.deployContract({
  classHash: contractClassHash,
  constructorCalldata: params
});
console.log('Deployed at:', result.address);
```

#### Inherited from

[`Account`](Account.md).[`deployContract`](Account.md#deploycontract)

***

### declareAndDeploy()

> **declareAndDeploy**(`payload`, `details?`): `Promise`\<[`DeclareDeployUDCResponse`](../type-aliases/DeclareDeployUDCResponse.md)\>

Defined in: [src/account/default.ts:558](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L558)

Declare and deploy a contract in a single method

#### Parameters

##### payload

[`DeclareAndDeployContractPayload`](../type-aliases/DeclareAndDeployContractPayload.md)

Combined declare and deploy configuration
- .contract - Compiled Sierra contract
- .casm - Compiled CASM (required for Cairo 1)
- .compiledClassHash - Pre-computed CASM hash
- .classHash - Pre-computed class hash, checked against .contract: a wrong one is refused
- .constructorCalldata - Constructor parameters, or felts already compiled
- .salt - Deployment salt
- .unique - Ensure unique deployment address

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) & [`waitForTransactionOptions`](../type-aliases/waitForTransactionOptions.md) = `{}`

Transaction execution options

#### Returns

`Promise`\<[`DeclareDeployUDCResponse`](../type-aliases/DeclareDeployUDCResponse.md)\>

Declaration and deployment results

#### Remarks

- Before declaring, checks the constructor calldata against the abi of `contract` (felts
  already compiled are read back with it), and a given `classHash` against `contract`:
  a mismatch fails before any transaction is sent
- Automatically skips declaration if contract is already declared
- With a given `nonce`, the deployment uses the next one when a declaration is sent
- Waits for both transactions to complete
- Does not support batch operations

#### Example

```typescript
const result = await account.declareAndDeploy({
  contract: compiledContract,
  casm: compiledCasm,
  constructorCalldata: [param1, param2]
});
```

#### Inherited from

[`Account`](Account.md).[`declareAndDeploy`](Account.md#declareanddeploy)

***

### deployAccount()

> **deployAccount**(`contractPayload`, `details?`): `Promise`\<[`DeployContractResponse`](../interfaces/DeployContractResponse.md)\>

Defined in: [src/account/default.ts:610](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L610)

Deploy the account contract itself on Starknet

#### Parameters

##### contractPayload

[`DeployAccountContractPayload`](../type-aliases/DeployAccountContractPayload.md) & `object`

Account deployment configuration
- .classHash - Account contract class hash
- .constructorCalldata - Constructor parameters
- .addressSalt - Salt for address generation
- .contractAddress - Pre-computed address
- .abi - Abi of the account contract (optional): the constructor calldata is checked against it

##### details?

[`UniversalDetails`](../interfaces/UniversalDetails.md) = `{}`

#### Returns

`Promise`\<[`DeployContractResponse`](../interfaces/DeployContractResponse.md)\>

Deployment transaction hash and contract address

#### Remarks

Used for deploying the account contract when using a pre-funded address

#### Example

```typescript
const deployment = await account.deployAccount({
  classHash: accountClassHash,
  constructorCalldata: { publicKey: pubKey },
  addressSalt: pubKey
});
```

#### Inherited from

`Account.deployAccount`

***

### hashMessage()

> **hashMessage**(`typedData`): `Promise`\<`string`\>

Defined in: [src/account/default.ts:703](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L703)

Hash a typed data message using Pedersen hash

#### Parameters

##### typedData

[`TypedData`](../Starknet.js-API/namespaces/RPC/interfaces/TypedData.md)

EIP-712 style typed data structure

#### Returns

`Promise`\<`string`\>

Message hash as hex string

#### Remarks

- Uses Pedersen hash function (not Keccak)
- Includes domain separation
- Result can be used for signature verification

#### Example

```typescript
const messageHash = await account.hashMessage(typedData);
```

#### Inherited from

[`Account`](Account.md).[`hashMessage`](Account.md#hashmessage)

***

### getSnip9Version()

> **getSnip9Version**(): `Promise`\<`"0"` \| `"1"` \| `"2"`\>

Defined in: [src/account/default.ts:716](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L716)

Verify if an account is compatible with SNIP-9 outside execution, and with which version of this standard.

#### Returns

`Promise`\<`"0"` \| `"1"` \| `"2"`\>

Not compatible, V1, V2.

#### Example

```typescript
const result = myAccount.getSnip9Version();
// result = "V1"
```

#### Inherited from

[`Account`](Account.md).[`getSnip9Version`](Account.md#getsnip9version)

***

### isValidSnip9Nonce()

> **isValidSnip9Nonce**(`nonce`): `Promise`\<`boolean`\>

Defined in: [src/account/default.ts:737](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L737)

Verify if a SNIP-9 nonce has not yet been used by the account.

#### Parameters

##### nonce

[`BigNumberish`](../type-aliases/BigNumberish.md)

SNIP-9 nonce to test.

#### Returns

`Promise`\<`boolean`\>

true if SNIP-9 nonce not yet used.

#### Example

```typescript
const result = myAccount.isValidSnip9Nonce(1234);
// result = true
```

#### Inherited from

[`Account`](Account.md).[`isValidSnip9Nonce`](Account.md#isvalidsnip9nonce)

***

### getSnip9Nonce()

> **getSnip9Nonce**(): `Promise`\<`string`\>

Defined in: [src/account/default.ts:761](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L761)

Outside transaction needs a specific SNIP-9 nonce, that we get in this function.
A SNIP-9 nonce can be any number not yet used ; no ordering is needed.

#### Returns

`Promise`\<`string`\>

an Hex string of a SNIP-9 nonce.

#### Example

```typescript
const result = myAccount.getSnip9Nonce();
// result = "0x28a612590dbc36927933c8ee0f357eee639c8b22b3d3aa86949eed3ada4ac55"
```

#### Inherited from

[`Account`](Account.md).[`getSnip9Nonce`](Account.md#getsnip9nonce)

***

### getOutsideTransaction()

> **getOutsideTransaction**(`options`, `calls`, `version?`, `nonce?`): `Promise`\<[`OutsideTransaction`](../interfaces/OutsideTransaction.md)\>

Defined in: [src/account/default.ts:798](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L798)

Creates an object containing transaction(s) that can be executed by an other account with` Account.executeFromOutside()`, called Outside Transaction.

#### Parameters

##### options

[`OutsideExecutionOptions`](../interfaces/OutsideExecutionOptions.md)

Parameters of the transaction(s).

##### calls

[`AllowArray`](../type-aliases/AllowArray.md)\<[`Call`](../type-aliases/Call.md)\>

Transaction(s) to execute.

##### version?

`"0"` \| `"1"` \| `"2"`

SNIP-9 version of the Account that creates the outside transaction.

##### nonce?

[`BigNumberish`](../type-aliases/BigNumberish.md)

Outside Nonce.

#### Returns

`Promise`\<[`OutsideTransaction`](../interfaces/OutsideTransaction.md)\>

and object that can be used in `Account.executeFromOutside()`

#### Example

```typescript
const now_seconds = Math.floor(Date.now() / 1000);
const callOptions: OutsideExecutionOptions = {
   caller: executorAccount.address, execute_after: now_seconds - 3600, execute_before: now_seconds + 3600 };
const call1: Call = { contractAddress: ethAddress, entrypoint: 'transfer', calldata: {
    recipient: recipientAccount.address, amount: cairo.uint256(100) } };
const outsideTransaction1: OutsideTransaction = await signerAccount.getOutsideTransaction(callOptions, call3);
// result = {
// outsideExecution: {
// caller: '0x64b48806902a367c8598f4f95c305e8c1a1acba5f082d294a43793113115691',
// nonce: '0x28a612590dbc36927933c8ee0f357eee639c8b22b3d3aa86949eed3ada4ac55',
// execute_after: 1723650229, execute_before: 1723704229, calls: [[Object]] },
// signature: Signature {
// r: 67518627037915514985321278857825384106482999609634873287406612756843916814n,
// s: 737198738569840639192844101690009498983611654458636624293579534560862067709n, recovery: 0 },
// signerAddress: '0x655f8fd7c4013c07cf12a92184aa6c314d181443913e21f7e209a18f0c78492',
// version: '2'
// }
```

#### Inherited from

[`Account`](Account.md).[`getOutsideTransaction`](Account.md#getoutsidetransaction)

***

### executeFromOutside()

> **executeFromOutside**(`outsideTransaction`, `opts?`): `Promise`\<\{ `transaction_hash`: `string`; \}\>

Defined in: [src/account/default.ts:858](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L858)

An account B executes a transaction that has been signed by an account A.
Fees are paid by B.

#### Parameters

##### outsideTransaction

[`AllowArray`](../type-aliases/AllowArray.md)\<[`OutsideTransaction`](../interfaces/OutsideTransaction.md)\>

the signed transaction generated by `Account.getOutsideTransaction()`.

##### opts?

[`UniversalDetails`](../interfaces/UniversalDetails.md)

same options than `Account.execute()`.

#### Returns

`Promise`\<\{ `transaction_hash`: `string`; \}\>

same response than `Account.execute()`.

#### Example

```typescript
const outsideTransaction1: OutsideTransaction = await signerAccount.getOutsideTransaction(callOptions, call1);
const outsideTransaction2: OutsideTransaction = await signerAccount.getOutsideTransaction(callOptions4, call4);
const result = await myAccount.executeFromOutside([
   outsideTransaction1,
   outsideTransaction2,
 ]);
// result = { transaction_hash: '0x11233...`}
```

#### Inherited from

[`Account`](Account.md).[`executeFromOutside`](Account.md#executefromoutside)

***

### buildInvocation()

> **buildInvocation**(`call`, `details`): `Promise`\<[`Invocation`](../type-aliases/Invocation.md)\>

Defined in: [src/account/default.ts:894](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L894)

#### Parameters

##### call

[`Call`](../type-aliases/Call.md)[]

##### details

[`InvocationsSignerDetails`](../type-aliases/InvocationsSignerDetails.md)

#### Returns

`Promise`\<[`Invocation`](../type-aliases/Invocation.md)\>

#### Inherited from

[`Account`](Account.md).[`buildInvocation`](Account.md#buildinvocation)

***

### buildDeclarePayload()

> **buildDeclarePayload**(`payload`, `details`): `Promise`\<[`DeclareContractTransaction`](../type-aliases/DeclareContractTransaction.md)\>

Defined in: [src/account/default.ts:909](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L909)

#### Parameters

##### payload

[`DeclareContractPayload`](../type-aliases/DeclareContractPayload.md)

##### details

[`InvocationsSignerDetails`](../type-aliases/InvocationsSignerDetails.md)

#### Returns

`Promise`\<[`DeclareContractTransaction`](../type-aliases/DeclareContractTransaction.md)\>

#### Inherited from

[`Account`](Account.md).[`buildDeclarePayload`](Account.md#builddeclarepayload)

***

### buildAccountDeployPayload()

> **buildAccountDeployPayload**(`__namedParameters`, `details`): `Promise`\<[`DeployAccountContractTransaction`](../type-aliases/DeployAccountContractTransaction.md)\>

Defined in: [src/account/default.ts:944](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/account/default.ts#L944)

#### Parameters

##### \_\_namedParameters

[`DeployAccountContractPayload`](../type-aliases/DeployAccountContractPayload.md) & `object`

##### details

[`InvocationsSignerDetails`](../type-aliases/InvocationsSignerDetails.md)

#### Returns

`Promise`\<[`DeployAccountContractTransaction`](../type-aliases/DeployAccountContractTransaction.md)\>

#### Inherited from

[`Account`](Account.md).[`buildAccountDeployPayload`](Account.md#buildaccountdeploypayload)

***

### getStarkName()

> **getStarkName**(`address?`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:41](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L41)

#### Parameters

##### address?

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`Account`](Account.md).[`getStarkName`](Account.md#getstarkname)

***

### getAddressFromStarkName()

> **getAddressFromStarkName**(`name`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:42](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L42)

#### Parameters

##### name

`string`

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`Account`](Account.md).[`getAddressFromStarkName`](Account.md#getaddressfromstarkname)

***

### getStarkProfile()

> **getStarkProfile**(`address`, `StarknetIdContract?`, `StarknetIdIdentityContract?`, `StarknetIdVerifierContract?`, `StarknetIdPfpContract?`, `StarknetIdPopContract?`, `StarknetIdMulticallContract?`): `Promise`\<[`StarkProfile`](../type-aliases/StarkProfile.md)\>

Defined in: [src/plugins/starknet-id/index.ts:43](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L43)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### StarknetIdContract?

`string`

##### StarknetIdIdentityContract?

`string`

##### StarknetIdVerifierContract?

`string`

##### StarknetIdPfpContract?

`string`

##### StarknetIdPopContract?

`string`

##### StarknetIdMulticallContract?

`string`

#### Returns

`Promise`\<[`StarkProfile`](../type-aliases/StarkProfile.md)\>

#### Inherited from

[`Account`](Account.md).[`getStarkProfile`](Account.md#getstarkprofile)

***

### getBrotherName()

> **getBrotherName**(`address`, `BrotherIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/brother-id/index.ts:47](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/brother-id/index.ts#L47)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### BrotherIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`Account`](Account.md).[`getBrotherName`](Account.md#getbrothername)

***

### getAddressFromBrotherName()

> **getAddressFromBrotherName**(`name`, `BrotherIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/brother-id/index.ts:48](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/brother-id/index.ts#L48)

#### Parameters

##### name

`string`

##### BrotherIdContract?

`string`

#### Returns

`Promise`\<`string`\>

#### Inherited from

[`Account`](Account.md).[`getAddressFromBrotherName`](Account.md#getaddressfrombrothername)

***

### getBrotherProfile()

> **getBrotherProfile**(`address`, `BrotherIdContract?`): `Promise`\<[`BrotherProfile`](../interfaces/BrotherProfile.md)\>

Defined in: [src/plugins/brother-id/index.ts:49](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/brother-id/index.ts#L49)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### BrotherIdContract?

`string`

#### Returns

`Promise`\<[`BrotherProfile`](../interfaces/BrotherProfile.md)\>

#### Inherited from

[`Account`](Account.md).[`getBrotherProfile`](Account.md#getbrotherprofile)

***

### fastExecute()

> **fastExecute**(`transactions`, `transactionsDetail?`, `waitDetail?`): `Promise`\<[`FastExecuteResponse`](../type-aliases/FastExecuteResponse.md)\>

Defined in: [src/plugins/fast-execute/types.ts:119](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/fast-execute/types.ts#L119)

Execute one or multiple calls through the account contract,
responding as soon as a new transaction is possible with the same account.
Useful for gaming usage where rapid consecutive transactions are needed.

This method requires the provider to be initialized with `pre_confirmed` blockIdentifier option.
RPC 0.9 minimum.

In a normal `account.execute()` call followed by `provider.waitForTransaction()`, you have immediate access
to the events and transaction report. Here, we process consecutive transactions faster, but events and
transaction reports are not available immediately.

As a consequence of the above, do not use contract/account deployment with this method.

#### Parameters

##### transactions

`any`

Single call or array of calls to execute

##### transactionsDetail?

`any`

Transaction execution options

##### waitDetail?

[`FastWaitForTransactionOptions`](../type-aliases/FastWaitForTransactionOptions.md)

Options to scan the
       network for the next possible transaction. `retries` is the number of times to retry (default: 50),
       `retryInterval` is the time in ms between retries (default: 500).

#### Returns

`Promise`\<[`FastExecuteResponse`](../type-aliases/FastExecuteResponse.md)\>

Response containing the transaction result and status for the next
         transaction. If `isReady` is true, you can execute the next transaction immediately. If false,
         timeout has been reached before the next transaction was possible.

#### Example

```typescript
const myProvider = new RpcProvider({
  nodeUrl: url,
  blockIdentifier: BlockTag.PRE_CONFIRMED
});
const myAccount = new Account({
  provider: myProvider,
  address: accountAddress0,
  signer: privateKey0
});

const resp = await myAccount.fastExecute(
  call,
  { tip: recommendedTip },
  { retries: 30, retryInterval: 500 }
);

// if resp.isReady is true, you can launch immediately a new tx
if (resp.isReady) {
  // send next transaction
}
```

#### Inherited from

[`Account`](Account.md).[`fastExecute`](Account.md#fastexecute)

***

### buildPaymasterTransaction()

> **buildPaymasterTransaction**(`calls`, `paymasterDetails`): `Promise`\<[`PreparedTransaction`](../type-aliases/PreparedTransaction.md)\>

Defined in: [src/plugins/paymaster/types/plugin.type.ts:36](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/types/plugin.type.ts#L36)

Build a transaction for paymaster execution

#### Parameters

##### calls

[`Call`](../type-aliases/Call.md)[]

Array of calls to be sponsored

##### paymasterDetails

[`PaymasterDetails`](../interfaces/PaymasterDetails.md)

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

#### Inherited from

[`Account`](Account.md).[`buildPaymasterTransaction`](Account.md#buildpaymastertransaction)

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

[`PaymasterDetails`](../interfaces/PaymasterDetails.md)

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

#### Inherited from

[`Account`](Account.md).[`estimatePaymasterTransactionFee`](Account.md#estimatepaymastertransactionfee)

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

[`PaymasterDetails`](../interfaces/PaymasterDetails.md)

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

#### Inherited from

[`Account`](Account.md).[`preparePaymasterTransaction`](Account.md#preparepaymastertransaction)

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

[`PaymasterDetails`](../interfaces/PaymasterDetails.md)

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

#### Inherited from

[`Account`](Account.md).[`executePaymasterTransaction`](Account.md#executepaymastertransaction)

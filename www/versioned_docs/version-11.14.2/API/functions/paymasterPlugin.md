# Function: paymasterPlugin()

> **paymasterPlugin**(`options?`): [`StarknetPlugin`](../interfaces/StarknetPlugin.md)\<`Record`\<`string`, `never`\>, [`PaymasterAccountMethods`](../interfaces/PaymasterAccountMethods.md)\>

Defined in: [src/plugins/paymaster/index.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/paymaster/index.ts#L35)

Paymaster plugin: adds the SNIP-29 paymaster members to an Account. They are `paymaster`,
`buildPaymasterTransaction`, `estimatePaymasterTransactionFee`, `preparePaymasterTransaction`
and `executePaymasterTransaction`. It is a default plugin. It adds nothing to a provider.

The plugin does not add a method that the account already has: when a subclass of Account
redefines a paymaster method, its method is kept.

## Parameters

### options?

[`PaymasterOptions`](../interfaces/PaymasterOptions.md) \| [`PaymasterInterface`](../classes/PaymasterInterface.md)

The paymaster to use: the options of a
`PaymasterRpc`, or a paymaster instance. Without them, the account uses a public paymaster
service, and no message is logged.

## Returns

[`StarknetPlugin`](../interfaces/StarknetPlugin.md)\<`Record`\<`string`, `never`\>, [`PaymasterAccountMethods`](../interfaces/PaymasterAccountMethods.md)\>

The plugin.

## Example

```typescript
const myAccount = new Account({
  provider: myProvider,
  address: accountAddress,
  signer: privateKey,
  plugins: [fastExecute(), paymasterPlugin({ nodeUrl: 'https://sepolia.paymaster.avnu.fi' })],
});
// myAccount.paymaster.nodeUrl = 'https://sepolia.paymaster.avnu.fi'
```

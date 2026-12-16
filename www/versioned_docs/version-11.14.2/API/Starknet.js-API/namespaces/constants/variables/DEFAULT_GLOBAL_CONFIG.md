# Variable: DEFAULT\_GLOBAL\_CONFIG

> `const` **DEFAULT\_GLOBAL\_CONFIG**: `object`

Defined in: [src/global/constants.ts:208](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/global/constants.ts#L208)

## Type Declaration

### logLevel

> **logLevel**: [`LogLevel`](../../../../type-aliases/LogLevel.md)

### rpcVersion

> **rpcVersion**: [`SupportedRpcVersion`](../type-aliases/SupportedRpcVersion.md)

### transactionVersion

> **transactionVersion**: [`SupportedTransactionVersion`](../type-aliases/SupportedTransactionVersion.md)

### resourceBoundsOverhead

> **resourceBoundsOverhead**: [`ResourceBoundsOverhead`](../../../../type-aliases/ResourceBoundsOverhead.md)

### defaultTipType

> **defaultTipType**: [`TipType`](../../../../type-aliases/TipType.md)

### channelDefaults

> **channelDefaults**: [`ChannelDefaults`](../type-aliases/ChannelDefaults.md)

### fetch

> **fetch**: `any`

### websocket

> **websocket**: `any`

### buffer

> **buffer**: `any`

### blake

> **blake**: ((`uint8Array`) => `Uint8Array`) \| `undefined`

Custom blake function

#### Param

**uint8Array**

The uint8Array to hash

#### Returns

The hash of the uint8Array

#### Example

```typescript
config.set('blake', (uint8Array: Uint8Array) => {
  return blake2s(uint8Array, { dkLen: 32 });
});
```

# Type Alias: HttpTransportOptions

> **HttpTransportOptions** = `object`

Defined in: [src/channel/transport/http.ts:7](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L7)

What [HttpTransport](../classes/HttpTransport.md) needs to POST an envelope.

## Properties

### nodeUrl

> **nodeUrl**: `string`

Defined in: [src/channel/transport/http.ts:12](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L12)

The HTTP endpoint of the Starknet node.

#### Example

```ts
'https://api.zan.top/public/starknet-sepolia/rpc/v0_10'
```

***

### headers?

> `optional` **headers?**: `object`

Defined in: [src/channel/transport/http.ts:14](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L14)

Extra headers sent with every request, an API key for instance.

***

### baseFetch

> **baseFetch**: `NonNullable`\<[`RpcProviderOptions`](RpcProviderOptions.md)\[`"baseFetch"`\]\>

Defined in: [src/channel/transport/http.ts:16](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L16)

The `fetch` implementation to use.

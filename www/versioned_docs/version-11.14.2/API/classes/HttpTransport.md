# Class: HttpTransport

Defined in: [src/channel/transport/http.ts:56](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L56)

The default transport: one POST per request, no connection to keep alive.

`nodeUrl`, `headers` and `baseFetch` are read once at construction, as `BatchClient` has
always done.

You rarely build one yourself — `RpcProvider` does it from its own options. Pass it explicitly
only to share it, or to give several providers the same configured `fetch`.

## Example

```typescript
const transport = new HttpTransport({
  nodeUrl: 'https://api.zan.top/public/starknet-sepolia/rpc/v0_10',
  baseFetch: fetch,
});
const myProvider = new RpcProvider({ transport });
```

## Implements

- [`RpcTransport`](../interfaces/RpcTransport.md)

## Constructors

### Constructor

> **new HttpTransport**(`options`): `HttpTransport`

Defined in: [src/channel/transport/http.ts:59](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L59)

#### Parameters

##### options

[`HttpTransportOptions`](../type-aliases/HttpTransportOptions.md)

#### Returns

`HttpTransport`

## Methods

### request()

#### Call Signature

> **request**(`body`): `Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)\>

Defined in: [src/channel/transport/http.ts:69](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L69)

POSTs the envelope and resolves with the parsed answer. See [RpcTransport.request](../interfaces/RpcTransport.md#request) for
the contract every transport honours.

##### Parameters

###### body

[`RequestBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/RequestBody.md)

A request envelope, or an array of them for a batch.

##### Returns

`Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)\>

The response envelope, or an array of them.

##### Implementation of

[`RpcTransport`](../interfaces/RpcTransport.md).[`request`](../interfaces/RpcTransport.md#request)

#### Call Signature

> **request**(`body`): `Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)[]\>

Defined in: [src/channel/transport/http.ts:70](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/channel/transport/http.ts#L70)

POSTs the envelope and resolves with the parsed answer. See [RpcTransport.request](../interfaces/RpcTransport.md#request) for
the contract every transport honours.

##### Parameters

###### body

[`RequestBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/RequestBody.md)[]

A request envelope, or an array of them for a batch.

##### Returns

`Promise`\<[`ResponseBody`](../Starknet.js-API/namespaces/RPC/namespaces/JRPC/type-aliases/ResponseBody.md)[]\>

The response envelope, or an array of them.

##### Implementation of

[`RpcTransport`](../interfaces/RpcTransport.md).[`request`](../interfaces/RpcTransport.md#request)

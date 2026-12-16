# ~~Function: randomAddress()~~

> **randomAddress**(): `string`

Defined in: [src/utils/stark/index.ts:179](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/stark/index.ts#L179)

Random Address based on random keyPair

## Returns

`string`

an hex string of a random felt

## Deprecated

misleading name : the result is a random felt, not an address.
Use [randomFelt](randomFelt.md) for a salt or a nonce, and [randomStarkPrivateKey](randomStarkPrivateKey.md) for a
private key.

## Example

```typescript
const result = stark.randomAddress();
// result = "0x51fc8126a13cd5ddb29a71ca399cb1e814f086f5af1b502d7151c14929554f"
```

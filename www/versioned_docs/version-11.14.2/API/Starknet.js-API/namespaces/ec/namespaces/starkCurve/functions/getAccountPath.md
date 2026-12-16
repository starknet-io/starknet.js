# Function: getAccountPath()

> **getAccountPath**(`layer`, `application`, `ethereumAddress`, `index`): `string`

Defined in: node\_modules/@scure/starknet/index.d.ts:187

Builds the StarkEx account derivation path for a layer, application, address, and index.

## Parameters

### layer

`string`

StarkEx layer name

### application

`string`

StarkEx application name

### ethereumAddress

`string`

Ethereum address used in derivation

### index

`number`

Final unhardened BIP32 child index inside the derived subtree; should be an integer in `[0, 2^31)`.

## Returns

`string`

BIP32 derivation path string.

## Throws

On wrong index types. TypeError

## Throws

On invalid index ranges or values. RangeError

## Example

Derive the StarkEx account path for one wallet and account index.
```ts
getAccountPath('starkex', 'starkdeployement', '0x1', 0);
```

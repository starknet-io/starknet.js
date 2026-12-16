# Variable: utils

> `const` **utils**: `object`

Defined in: node\_modules/@scure/starknet/index.d.ts:121

Helper methods for Stark private keys and point precomputation.
Private-key helpers treat string/Uint8Array inputs as raw secret-key bytes; `precompute()`
mutates and returns the supplied point.

## Type Declaration

### normPrivateKeyToScalar

> **normPrivateKeyToScalar**: (`key`) => `bigint`

#### Parameters

##### key

`TArg`\<`PrivKey`\>

#### Returns

`bigint`

### randomPrivateKey

> **randomPrivateKey**: () => `Uint8Array`

#### Returns

`Uint8Array`

### precompute

> **precompute**: (`windowSize?`, `point?`) => [`WeierstrassPoint`](../../weierstrass/interfaces/WeierstrassPoint.md)\<`bigint`\>

#### Parameters

##### windowSize?

`number`

##### point?

[`WeierstrassPoint`](../../weierstrass/interfaces/WeierstrassPoint.md)\<`bigint`\>

#### Returns

[`WeierstrassPoint`](../../weierstrass/interfaces/WeierstrassPoint.md)\<`bigint`\>

### isValidPrivateKey()

> **isValidPrivateKey**(`privateKey`): `boolean`

#### Parameters

##### privateKey

`PrivKey`

#### Returns

`boolean`

## Example

Check whether a candidate private key lies in the Stark scalar field.
```ts
utils.isValidPrivateKey('01');
```

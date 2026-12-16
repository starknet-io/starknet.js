# Interface: StarknetIdProviderMethods

Defined in: [src/plugins/starknet-id/index.ts:26](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L26)

## Extended by

- [`RpcProvider`](../classes/RpcProvider.md)

## Methods

### getStarkName()

> **getStarkName**(`address`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:27](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L27)

#### Parameters

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

***

### getAddressFromStarkName()

> **getAddressFromStarkName**(`name`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:28](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L28)

#### Parameters

##### name

`string`

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

***

### getStarkProfile()

> **getStarkProfile**(`address`, `StarknetIdContract?`, `StarknetIdIdentityContract?`, `StarknetIdVerifierContract?`, `StarknetIdPfpContract?`, `StarknetIdPopContract?`, `StarknetIdMulticallContract?`): `Promise`\<[`StarkProfile`](../type-aliases/StarkProfile.md)\>

Defined in: [src/plugins/starknet-id/index.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L29)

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

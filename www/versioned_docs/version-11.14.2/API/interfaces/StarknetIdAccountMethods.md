# Interface: StarknetIdAccountMethods

Defined in: [src/plugins/starknet-id/index.ts:40](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L40)

## Extended by

- [`Account`](../classes/Account.md)

## Methods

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

# Class: StarknetIdImpl

Defined in: [src/plugins/starknet-id/index.ts:56](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L56)

## Constructors

### Constructor

> **new StarknetIdImpl**(): `StarknetIdImpl`

#### Returns

`StarknetIdImpl`

## Methods

### getStarkName()

> `static` **getStarkName**(`provider`, `address`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:57](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L57)

#### Parameters

##### provider

[`ProviderInterface`](ProviderInterface.md)

##### address

[`BigNumberish`](../type-aliases/BigNumberish.md)

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

***

### getAddressFromStarkName()

> `static` **getAddressFromStarkName**(`provider`, `name`, `StarknetIdContract?`): `Promise`\<`string`\>

Defined in: [src/plugins/starknet-id/index.ts:91](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L91)

#### Parameters

##### provider

[`ProviderInterface`](ProviderInterface.md)

##### name

`string`

##### StarknetIdContract?

`string`

#### Returns

`Promise`\<`string`\>

***

### getStarkProfile()

> `static` **getStarkProfile**(`provider`, `address`, `StarknetIdContract?`, `StarknetIdIdentityContract?`, `StarknetIdVerifierContract?`, `StarknetIdPfpContract?`, `StarknetIdPopContract?`, `StarknetIdMulticallContract?`): `Promise`\<[`StarkProfile`](../type-aliases/StarkProfile.md)\>

Defined in: [src/plugins/starknet-id/index.ts:123](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/plugins/starknet-id/index.ts#L123)

#### Parameters

##### provider

[`ProviderInterface`](ProviderInterface.md)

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

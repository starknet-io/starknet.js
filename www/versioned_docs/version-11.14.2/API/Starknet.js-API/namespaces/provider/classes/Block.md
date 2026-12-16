# Class: Block

Defined in: [src/utils/provider.ts:190](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L190)

A Block reads the identifier of a block, and gives it in the form that an RPC request expects.

- A number, or a string of digits, is a block number. `identifier` returns `{ block_number: 631581 }`.
- A hex string or a bigint is a block hash. A block hash is a felt. `identifier` returns
  `{ block_hash: '0x…' }`, with a lowercase `0x` and without leading zeros, as the RPC
  specification asks.
- A block tag (`'latest'`, `'pre_confirmed'` or `'l1_accepted'`) stays a tag. `identifier` returns it.
- `null` and `undefined` mean `'latest'`.

A Block cannot be changed after its creation. For another block, create a new Block.

## Example

```typescript
const result = new provider.Block('631581').identifier;
// result = { block_number: 631581 }
```

## Constructors

### Constructor

> **new Block**(`_identifier`): `Block`

Defined in: [src/utils/provider.ts:217](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L217)

Create a Block.

#### Parameters

##### \_identifier

[`BlockIdentifier`](../../../../type-aliases/BlockIdentifier.md)

the block number, the block hash or the block tag.
`null` and `undefined` mean `'latest'`.

#### Returns

`Block`

#### Throws

The identifier names no block. It is an empty string, a text that is not a
block tag, a hash that is not a felt (`'0x'`, a negative bigint, or a value larger than the
largest felt), a number that is not an integer, a negative number, a number larger than
`Number.MAX_SAFE_INTEGER`, or a value that is not a string, a number or a bigint.

#### Example

```typescript
const result = new provider.Block('0X0abc').identifier;
// result = { block_hash: '0xabc' }

new provider.Block(1.5);
// throws Error: Block number (1.5) must be an integer
```

## Properties

### hash

> `readonly` **hash**: `string` \| `null` = `null`

Defined in: [src/utils/provider.ts:192](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L192)

It holds the block hash when the block is given by its hash. Otherwise, it is null.

***

### number

> `readonly` **number**: `number` \| `null` = `null`

Defined in: [src/utils/provider.ts:195](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L195)

It holds the block number when the block is given by its number. Otherwise, it is null.

***

### tag

> `readonly` **tag**: [`EBlockTag`](../../RPC/namespaces/RPCSPEC09/type-aliases/EBlockTag.md) \| `null` = `null`

Defined in: [src/utils/provider.ts:198](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L198)

It holds the block tag when the block is given by a tag. Otherwise, it is null.

## Accessors

### identifier

#### Get Signature

> **get** **identifier**(): [`BLOCK_ID`](../../RPC/type-aliases/BLOCK_ID.md)

Defined in: [src/utils/provider.ts:264](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L264)

##### Example

```typescript
const result = new provider.Block(56789).identifier;
// result = { block_number: 56789 }
```

##### Returns

[`BLOCK_ID`](../../RPC/type-aliases/BLOCK_ID.md)

the block in the form of the `block_id` of an RPC request:
`{ block_number: number }`, `{ block_hash: string }` or a block tag.

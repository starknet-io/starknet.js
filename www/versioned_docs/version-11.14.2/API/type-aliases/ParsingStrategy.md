# Type Alias: ParsingStrategy

> **ParsingStrategy** = `object`

Defined in: [src/utils/calldata/parser/parsingStrategy.ts:28](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parsingStrategy.ts#L28)

Parsing map for parser, request and response parsers are separated
Configure parsing strategy for each abi type

## Properties

### request

> **request**: `Record`\<[`AbiEntryType`](AbiEntryType.md), (`val`) => `any`\>

Defined in: [src/utils/calldata/parser/parsingStrategy.ts:29](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parsingStrategy.ts#L29)

***

### response

> **response**: `Record`\<[`AbiEntryType`](AbiEntryType.md), (`responseIterator`) => `any`\>

Defined in: [src/utils/calldata/parser/parsingStrategy.ts:30](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/calldata/parser/parsingStrategy.ts#L30)

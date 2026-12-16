# Type Alias: BlockIdentifier

> **BlockIdentifier** = [`BlockNumber`](BlockNumber.md) \| [`BigNumberish`](BigNumberish.md)

Defined in: [src/types/lib/index.ts:304](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/index.ts#L304)

hex string and BigInt are detected as block hashes

decimal string and number are detected as block numbers

text string are detected as block tag

null return 'latest' block tag

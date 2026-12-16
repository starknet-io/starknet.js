# Function: compressProgram()

> **compressProgram**(`jsonProgram`): `Promise`\<`string`\>

Defined in: [src/utils/stark/index.ts:67](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/stark/index.ts#L67)

Compress compiled Cairo 0 program

[Reference](https://github.com/starkware-libs/cairo-lang/blob/v0.14.0.1/src/starkware/starknet/services/api/gateway/transaction_utils.py#L34-L39)

## Parameters

### jsonProgram

`string` \| [`Program`](../../../../interfaces/Program.md)

Representing the compiled Cairo 0 program

## Returns

`Promise`\<`string`\>

Compressed Cairo 0 program

## Example

```typescript
const contractCairo0 = json.parse(fs.readFileSync("./cairo0contract.json").toString("ascii"));
const result = stark.compressProgram(contractCairo0);
// result = "H4sIAAAAAAAAA+1dC4/bOJL+K4aBu01me7r5EEUyixzQk/TuB..."
```

# Variable: computeHashOnElements

> `const` **computeHashOnElements**: (`data`, `fn?`) => `TRet`\<`PedersenArg`\>

Defined in: node\_modules/@scure/starknet/index.d.ts:217

Hashes a list of elements with Pedersen while preserving input order and appending the length.

## Parameters

### data

`TArg`\<`PedersenArg`[]\>

elements to hash

### fn?

*typeof* [`pedersen`](../functions/pedersen.md)

Pairwise fold function, called as `fn(acc, next)` for each
element and once more with `data.length`.

## Returns

`TRet`\<`PedersenArg`\>

Folded hash result.

## Example

Hash an ordered list of elements with the Starknet Pedersen fold.
```ts
computeHashOnElements([1, 2, 3]);
```

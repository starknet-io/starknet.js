# Variable: TYPED\_DATA\_MAX\_TYPES

> `const` **TYPED\_DATA\_MAX\_TYPES**: `64` = `64`

Defined in: [src/global/constants.ts:91](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/global/constants.ts#L91)

The most types that the `types` object of one typed data message (SNIP-12) may declare.

Real messages declare a few types: an outside execution (SNIP-9) declares 3, the domain
included. 64 leaves a wide margin above that. A higher limit would only let a message make each
struct cost more to hash, or overflow the call stack with a long chain of types. So the hash
functions of `typedData` refuse a message that declares more types than this.

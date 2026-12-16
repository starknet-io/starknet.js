# Variable: EBlockTag

> `const` **EBlockTag**: `object`

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/constants.d.ts:150

A tag specifying a dynamic reference to a block.

## Type Declaration

### LATEST

> `readonly` **LATEST**: `"latest"`

Tag `latest` refers to the latest Starknet block finalized by the consensus on L2.

### PRE\_CONFIRMED

> `readonly` **PRE\_CONFIRMED**: `"pre_confirmed"`

Tag `pre_confirmed` refers to the block which is currently being built by the block proposer in height `latest` + 1.

### L1\_ACCEPTED

> `readonly` **L1\_ACCEPTED**: `"l1_accepted"`

Tag `l1_accepted` refers to the latest Starknet block which was included in a state update on L1 and finalized by the consensus on L1.

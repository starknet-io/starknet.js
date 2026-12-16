# Variable: BlockTag

> **BlockTag**: `object`

Defined in: [src/provider/types/spec.type.ts:224](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/provider/types/spec.type.ts#L224)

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

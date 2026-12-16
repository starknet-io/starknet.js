# Type Alias: DEPRECATED\_HINT

> **DEPRECATED\_HINT** = `"AssertCurrentAccessIndicesIsEmpty"` \| `"AssertAllKeysUsed"` \| `"AssertLeAssertThirdArcExcluded"` \| \{ `AssertAllAccessesUsed`: \{ `n_used_accesses`: [`CellRef`](CellRef.md); \}; \} \| \{ `AssertLtAssertValidInput`: \{ `a`: [`ResOperand`](ResOperand.md); `b`: [`ResOperand`](ResOperand.md); \}; \} \| \{ `Felt252DictRead`: \{ `dict_ptr`: [`ResOperand`](ResOperand.md); `key`: [`ResOperand`](ResOperand.md); `value_dst`: [`CellRef`](CellRef.md); \}; \} \| \{ `Felt252DictWrite`: \{ `dict_ptr`: [`ResOperand`](ResOperand.md); `key`: [`ResOperand`](ResOperand.md); `value`: [`ResOperand`](ResOperand.md); \}; \}

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/executable.d.ts:54

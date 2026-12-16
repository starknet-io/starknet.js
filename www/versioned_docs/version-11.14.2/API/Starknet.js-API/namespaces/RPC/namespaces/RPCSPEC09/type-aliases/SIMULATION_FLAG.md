# Type Alias: SIMULATION\_FLAG

> **SIMULATION\_FLAG** = *typeof* [`SKIP_VALIDATE`](../variables/ESimulationFlag.md#skip_validate) \| *typeof* [`SKIP_FEE_CHARGE`](../variables/ESimulationFlag.md#skip_fee_charge)

Defined in: node\_modules/@starknet-io/starknet-types-09/dist/types/api/components.d.ts:75

Flags that indicate how to simulate a given transaction. By default, the sequencer behavior is replicated locally (enough funds are expected to be in the account, and the fee will be deducted from the balance before the simulation of the next transaction). To skip the fee charge, use the SKIP_FEE_CHARGE flag.

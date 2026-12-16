# Type Alias: COMMON\_RECEIPT\_PROPERTIES

> **COMMON\_RECEIPT\_PROPERTIES** = `object` & `SimpleOneOf`\<`SUCCESSFUL_COMMON_RECEIPT_PROPERTIES`, `REVERTED_COMMON_RECEIPT_PROPERTIES`\>

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/components.d.ts:830

Common properties shared by all transaction receipts

## Type Declaration

### transaction\_hash

> **transaction\_hash**: [`TXN_HASH`](TXN_HASH.md)

### actual\_fee

> **actual\_fee**: [`FEE_PAYMENT`](FEE_PAYMENT.md)

### finality\_status

> **finality\_status**: [`TXN_FINALITY_STATUS`](TXN_FINALITY_STATUS.md)

### messages\_sent

> **messages\_sent**: [`MSG_TO_L1`](MSG_TO_L1.md)[]

### events

> **events**: [`EVENT`](EVENT.md)[]

### execution\_resources

> **execution\_resources**: [`EXECUTION_RESOURCES`](EXECUTION_RESOURCES.md)

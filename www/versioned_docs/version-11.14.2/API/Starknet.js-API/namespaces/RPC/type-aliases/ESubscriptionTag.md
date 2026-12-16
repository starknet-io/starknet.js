# Type Alias: ESubscriptionTag

> **ESubscriptionTag** = *typeof* [`ESubscriptionTag`](../variables/ESubscriptionTag.md)\[keyof *typeof* [`ESubscriptionTag`](../variables/ESubscriptionTag.md)\]

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/api/constants.d.ts:123

Tags that control what additional fields are included in subscription responses.
INCLUDE_PROOF_FACTS: Include proof_facts field in the response (an empty array is returned if no proof facts exist for the transaction; only applicable to INVOKE transactions with version 3).

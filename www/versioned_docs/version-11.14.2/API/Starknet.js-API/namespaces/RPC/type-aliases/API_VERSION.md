# Type Alias: API\_VERSION

> **API\_VERSION** = `` `${number}.${number}` `` \| `` `${number}.${number}.${number}` ``

Defined in: node\_modules/@starknet-io/starknet-types-0105/dist/types/wallet-api/components.d.ts:139

A wallet API version, following semantic versioning (no pre-release).
When used as a request parameter and not specified, the latest is assumed.

## Pattern

^[0-9]+\\.[0-9]+(\\.[0-9]+)?$

## Example

```ts
"0.8" | "0.10.4"
```

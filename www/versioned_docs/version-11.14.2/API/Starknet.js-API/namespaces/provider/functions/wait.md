# Function: wait()

> **wait**(`delay`): `Promise`\<`unknown`\>

Defined in: [src/utils/provider.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/provider.ts#L35)

Helper - Async Sleep for 'delay' time

## Parameters

### delay

`number`

Number of milliseconds to delay

## Returns

`Promise`\<`unknown`\>

## Example

```typescript
await provider.wait(1000) // 1000 milliseconds == 1 second
```

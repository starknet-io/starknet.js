# Function: addGetByPathMethod()

> **addGetByPathMethod**(`parsedEvents`): [`ParsedEvents`](../../../../type-aliases/ParsedEvents.md)

Defined in: [src/utils/events/index.ts:271](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/utils/events/index.ts#L271)

Add getByPath helper method to parsed events array
This method allows finding events by partial key path matching

## Parameters

### parsedEvents

[`ParsedEvents`](../../../../type-aliases/ParsedEvents.md)

Array of parsed events to enhance

## Returns

[`ParsedEvents`](../../../../type-aliases/ParsedEvents.md)

The same array with getByPath method attached

## Example

```typescript
const events = addGetByPathMethod(parsedEvents);
const transferEvent = events.getByPath('Transfer');
```

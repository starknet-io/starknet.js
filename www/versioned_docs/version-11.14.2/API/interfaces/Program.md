# Interface: Program

Defined in: [src/types/lib/contract/legacy.ts:31](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L31)

## Properties

### builtins

> **builtins**: `string`[]

Defined in: [src/types/lib/contract/legacy.ts:32](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L32)

***

### data

> **data**: `string`[]

Defined in: [src/types/lib/contract/legacy.ts:33](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L33)

***

### hints

> **hints**: `Record`\<`string`, [`Hint`](../type-aliases/Hint.md)[]\>

Defined in: [src/types/lib/contract/legacy.ts:34](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L34)

***

### prime

> **prime**: `string`

Defined in: [src/types/lib/contract/legacy.ts:35](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L35)

***

### attributes?

> `optional` **attributes?**: `object`[]

Defined in: [src/types/lib/contract/legacy.ts:36](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L36)

#### accessible\_scopes?

> `optional` **accessible\_scopes?**: `string`[]

#### end\_pc?

> `optional` **end\_pc?**: `number`

#### flow\_tracking\_data?

> `optional` **flow\_tracking\_data?**: `object`

##### flow\_tracking\_data.ap\_tracking?

> `optional` **ap\_tracking?**: `object`

##### flow\_tracking\_data.ap\_tracking.group?

> `optional` **group?**: `number`

##### flow\_tracking\_data.ap\_tracking.offset?

> `optional` **offset?**: `number`

##### flow\_tracking\_data.reference\_ids?

> `optional` **reference\_ids?**: `Record`\<`string`, `number`\>

#### name?

> `optional` **name?**: `string`

#### start\_pc?

> `optional` **start\_pc?**: `number`

#### value?

> `optional` **value?**: `string` \| `number`

***

### compiler\_version?

> `optional` **compiler\_version?**: `string`

Defined in: [src/types/lib/contract/legacy.ts:50](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L50)

***

### main\_scope?

> `optional` **main\_scope?**: `string`

Defined in: [src/types/lib/contract/legacy.ts:51](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L51)

***

### identifiers?

> `optional` **identifiers?**: `Record`\<`string`, \{ `destination`: `string`; `type`: `"alias"`; \} \| \{ `decorators`: `string`[]; `pc`: `number`; `type`: `"function"`; `implicit_args?`: \{ `full_name`: `string`; `members`: `Record`\<`string`, \{ `cairo_type`: `string`; `offset`: `number`; \}\>; `size`: `number`; `type`: `"struct"`; \}; `explicit_args?`: \{ `full_name`: `string`; `members`: `Record`\<`string`, \{ `cairo_type`: `string`; `offset`: `number`; \}\>; `size`: `number`; `type`: `"struct"`; \}; `return_type?`: \{ `cairo_type`: `string`; `type`: `"type_definition"`; \}; \} \| \{ `full_name`: `string`; `members`: `Record`\<`string`, \{ `cairo_type`: `string`; `offset`: `number`; \}\> \| `Record`\<`string`, `never`\>; `size`: `number`; `type`: `"struct"`; \} \| \{ `cairo_type`: `string`; `type`: `"type_definition"`; \} \| \{ `type`: `"namespace"`; \} \| \{ `type`: `"const"`; `value`: `string` \| `number`; \} \| \{ `pc`: `number`; `type`: `"label"`; \} \| \{ `cairo_type`: `string`; `full_name`: `string`; `references`: `object`[]; `type`: `"reference"`; \}\>

Defined in: [src/types/lib/contract/legacy.ts:52](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L52)

***

### reference\_manager?

> `optional` **reference\_manager?**: `Record`\<`string`, \{ `references`: `unknown`[]; \}\>

Defined in: [src/types/lib/contract/legacy.ts:134](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L134)

***

### debug\_info?

> `optional` **debug\_info?**: `Record`\<`string`, \{ `file_contents?`: `Record`\<`string`, `string`\>; `instruction_locations?`: `Record`\<`string`, `unknown`[]\>; \}\>

Defined in: [src/types/lib/contract/legacy.ts:140](https://github.com/starknet-foundation/starknet.js/blob/v11.14.2/src/types/lib/contract/legacy.ts#L140)

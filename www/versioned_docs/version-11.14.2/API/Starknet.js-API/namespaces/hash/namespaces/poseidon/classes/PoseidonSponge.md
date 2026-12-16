# Class: PoseidonSponge

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:144

## Param

**Fp**

Field implementation.

## Param

**rate**

Sponge rate.

## Param

**capacity**

Sponge capacity.

## Param

**hash**

Poseidon permutation.

## Example

Wrap one Poseidon permutation in a sponge interface.

```ts
import { PoseidonSponge, grainGenConstants, poseidon } from '@noble/curves/abstract/poseidon.js';
import { Field } from '@noble/curves/abstract/modular.js';
const Fp = Field(17n);
const constants = grainGenConstants({ Fp, t: 2, roundsFull: 8, roundsPartial: 8 });
const hash = poseidon({ ...constants, Fp, t: 2, roundsFull: 8, roundsPartial: 8, sboxPower: 3 });
const sponge = new PoseidonSponge(Fp, 1, 1, hash);
sponge.absorb([1n]);
const out = sponge.squeeze(1);
```

## Constructors

### Constructor

> **new PoseidonSponge**(`Fp`, `rate`, `capacity`, `hash`): `PoseidonSponge`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:152

#### Parameters

##### Fp

`IField`\<`bigint`\>

##### rate

`number`

##### capacity

`number`

##### hash

[`PoseidonFn`](../type-aliases/PoseidonFn.md)

#### Returns

`PoseidonSponge`

## Properties

### rate

> `readonly` **rate**: `number`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:146

***

### capacity

> `readonly` **capacity**: `number`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:147

***

### hash

> `readonly` **hash**: [`PoseidonFn`](../type-aliases/PoseidonFn.md)

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:148

## Methods

### absorb()

> **absorb**(`input`): `void`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:154

#### Parameters

##### input

`bigint`[]

#### Returns

`void`

***

### squeeze()

> **squeeze**(`count`): `bigint`[]

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:155

#### Parameters

##### count

`number`

#### Returns

`bigint`[]

***

### clean()

> **clean**(): `void`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:156

#### Returns

`void`

***

### clone()

> **clone**(): `PoseidonSponge`

Defined in: node\_modules/@noble/curves/abstract/poseidon.d.ts:157

#### Returns

`PoseidonSponge`

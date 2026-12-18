[@zokugun/ts-type-lite](https://github.com/zokugun/node-ts-type-lite)
=======================================================================

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
[![NPM Version](https://img.shields.io/npm/v/@zokugun/ts-type-lite?color=brightgreen)](https://www.npmjs.com/package/@zokugun/ts-type-lite)
[![NodeJS Version](https://img.shields.io/badge/node.js-%3E%3D%2018.20-green)](#requirements)
[![Modules](https://img.shields.io/badge/modules-ESM%20%7C%20CJS-green)](#requirements)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-f87171?logo=kofi&logoColor=white)](https://ko-fi.com/daiyam)
[![Liberapay](https://img.shields.io/badge/Liberapay-facc15?logo=liberapay&logoColor=black)](https://liberapay.com/daiyam/donate)
[![PayPal](https://img.shields.io/badge/PayPal-5277C3?logo=paypal&logoColor=white)](https://paypal.me/daiyam99)

> A set of advanced TypeScript utility types designed to reduce boilerplate when dealing with complex function signatures and data structures.

Features
--------

- **Strict Typing**: Uses strict TypeScript to avoid implicit any issues.
- **Promise Logic**: Simplifies handling of asynchronous return values.
- **Clean Signatures**: Reduces boilerplate in complex function definitions.
- **Iterable Support**: Standardizes iterable and factory patterns.
- **Union Utilities**: Provides tools for transforming union types.
- **Functional Design**: Works well with functional programming patterns.

Installation
------------

```bash
npm add @zokugun/ts-type-lite
```

Requirements
------------

- **Node.js**: `v18.20` or higher
- **Modules**: ECMAScript Modules (`ESM`) or CommonJS (`CJS`)

Quick Start
-----------

### 1. MaybeArray – accept a single value or an array

`MaybeArray<T>` is `T | T[]`. Use it for APIs that should handle one item or many.

```typescript
import type { MaybeArray } from '@zokugun/ts-type-lite'

export function logIds(ids: MaybeArray<number>): void {
   const list = Array.isArray(ids) ? ids : [ids];

   for(const id of list) {
      console.log(`id ${id}`);
   }
}

logIds(1);
logIds([2, 3]);
```

---

### 2. Filtering Functions by Async Behavior

Use `AsyncFunctionFilter` and `SyncFunctionFilter` to retain function types that match the desired behavior.

```typescript
import type { AsyncFunctionFilter, SyncFunctionFilter } from '@zokugun/ts-type-lite';

type Fetcher = AsyncFunctionFilter<(url: string) => Promise<string>>;
type Logger = SyncFunctionFilter<(message: string) => void>;

const runFetch: Fetcher = async (url) => {
   const res = await fetch(url);
   return res.text();
};

const logMessage: Logger = (msg) => console.log(msg);

// This would be a type error — returns a promise but SyncFunctionFilter rejects it
// const badLogger: Logger = async (msg) => console.log(msg);
```

`AsyncFunctionFilter` retains functions whose return type is a `Promise`.
`SyncFunctionFilter` rejects functions that can return a promise or accept a callback as their last parameter.

---

### 3. Tagged values

Use `Tagged<T, TagName>` to distinguish values that share a TypeScript base type, and `UnwrapBranded<T>` to recover that base type.

```typescript
import type { Tagged, UnwrapBranded } from '@zokugun/ts-type-lite'

type UserId = Tagged<string, 'database'>
type RawUserId = UnwrapBranded<UserId> // string
```

API Reference
-------------

All exports are types; this package has no runtime API.

### Basics

| Type             | Description                                                          |
| :--------------- | :------------------------------------------------------------------- |
| `AnyPrimitive`   | Includes `Primitive`, `null`, `undefined`, and `symbol`.             |
| `BoxedPrimitive` | The boxed wrapper types `BigInt`, `Boolean`, `Number`, and `String`. |
| `IsAny<T>`       | Evaluates to `true` if `T` is `any`, otherwise `false`.              |
| `IsNever<T>`     | Evaluates to `true` if `T` is `never`, otherwise `false`.            |
| `MaybeArray<T>`  | Accepts either `T` or an array of `T`.                               |
| `Numeric`        | The union of primitive and boxed `number` and `bigint` types.        |
| `Primitive`      | The union `boolean \| bigint \| number \| string`.                   |

### Functions

| Type                            | Description                                                                                                             |
| :------------------------------ | :---------------------------------------------------------------------------------------------------------------------- |
| `AnyAsyncFunction`              | Function signature returning a `Promise`.                                                                               |
| `AnyAsyncIterableFunction`      | Function signature returning an `AsyncIterable`.                                                                        |
| `AnySyncFunction`               | Broad function signature with `NonPromise<unknown>` as its return type.                                                 |
| `AnySyncIterableFunction`       | Function signature returning an `Iterable`.                                                                             |
| `AsyncFunction<Args, R>`        | Function with parameters `Args` returning `Promise<R>`.                                                                 |
| `AsyncFunctionFilter<Fn>`       | Retains `Fn` if its return type is a `Promise`; otherwise resolves to `never`.                                          |
| `LastParameterIsFunction<Args>` | Reports whether a tuple's final parameter is a function, including an optional final function parameter.                |
| `MaybePromise<T>`               | The union `T \| Promise<T>`; this alias uses native `Promise`, not arbitrary thenables.                                 |
| `NonCallable<T>`                | Removes callable members from `T`.                                                                                      |
| `NonPromise<T>`                 | Removes `Promise` members from `T`.                                                                                     |
| `SyncFunction<Args, R>`         | Function with parameters `Args` returning `NonPromise<R>`.                                                              |
| `SyncFunctionFilter<Fn>`        | Retains `Fn` if it returns no `Promise` possibility and has no final callback parameter; otherwise resolves to `never`. |

### Numerics

#### Classification

| Type                                | Description                                                                                                               |
| :---------------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| `Float<T = number>`                 | Extracts floating-point number literals from `T`.                                                                         |
| `Integer<T = number>`               | Extracts integer number and bigint literals from `T`.                                                                     |
| `IsFloat<T>`                        | Evaluates to `true` for floating-point number literals and `false` for other values; evaluates to `boolean` for `any`.    |
| `IsInteger<T>`                      | Evaluates to `true` for integer number or bigint literals and `false` for other values; evaluates to `boolean` for `any`. |
| `Finite<T extends number = number>` | Retains finite number literals, excluding positive and negative infinity.                                                 |

#### Sign filters and predicates


| Type                                               | Description                                                     |
| :------------------------------------------------- | :-------------------------------------------------------------- |
| `Positive<T extends number \| bigint = number>`    | Extracts positive finite numeric literals.                      |
| `PositiveFloat<T extends number = number>`         | Extracts positive floating-point number literals.               |
| `PositiveInteger<T extends number = number>`       | Extracts positive integer number literals.                      |
| `Negative<T extends number \| bigint = number>`    | Extracts negative finite numeric literals.                      |
| `NegativeFloat<T extends number = number>`         | Extracts negative floating-point number literals.               |
| `NegativeInteger<T extends number = number>`       | Extracts negative integer number literals.                      |
| `NonNegative<T extends number \| bigint = number>` | Extracts finite numeric literals greater than or equal to zero. |
| `NonNegativeInteger<T extends number = number>`    | Extracts non-negative integer number literals.                  |
| `IsPositive<T extends number \| bigint>`           | Tests whether numeric literal members are positive.             |
| `IsNegative<T extends number \| bigint>`           | Tests whether numeric literal members are negative.             |

For predicate types, unions can produce `boolean` when their members have different signs. `never` evaluates to `false`. `any` evaluates to `boolean`.

#### Special values

| Type               | Description                          |
| :----------------- | :----------------------------------- |
| `Zero`             | The union `0 \| 0n`.                 |
| `PositiveInfinity` | Type representing positive infinity. |
| `NegativeInfinity` | Type representing negative infinity. |

### Resolvables

| Type                         | Description                                                                                                           |
| :--------------------------- | :-------------------------------------------------------------------------------------------------------------------- |
| `AsyncIterableResolvable<T>` | An `AsyncIterable<T>` or a zero-argument function returning one.                                                      |
| `AsyncResolvable<T, Args>`   | A `Promise<T>` or a function with parameters `Args` returning `Promise<T>`.                                           |
| `Resolvable<T, Args>`        | Either an `AsyncResolvable<T, Args>` or a synchronous function returning `T`. It does not include a direct `T` value. |
| `SyncIterableResolvable<T>`  | An `Iterable<T>` or a zero-argument function returning one.                                                           |
| `SyncResolvable<T, Args>`    | A function with parameters `Args` returning a non-`Promise` `T`.                                                      |

### Tags

| Type                              | Description                                                                         |
| :-------------------------------- | :---------------------------------------------------------------------------------- |
| `Flavor<T, TagName>`              | Adds an optional tag to `T`, useful for distinguishing compatible types.            |
| `GetTagMetadata<T, TagName>`      | Retrieves metadata associated with a tag.                                           |
| `Tag<TagName, TagMetadata>`       | Creates a tag container for a name and its metadata.                                |
| `TagContainer<Token>`             | Represents a container of tag information.                                          |
| `Tagged<T, TagName, TagMetadata>` | Adds a required tag and optional metadata to `T`.                                   |
| `UnwrapBranded<T>`                | Removes a tag from a primitive type while preserving its underlying primitive type. |
| `UnwrapTagged<T>`                 | Removes tag information from a tagged type.                                         |

### Utilities

| Type                     | Description                                                                                                            |
| :----------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| `SimplifyJunction<T>`    | Remaps eligible intersections into a simpler object type while preserving primitives and callable/constructable types. |
| `SimplifyUnion<T>`       | Reconstructs a union type to simplify its display.                                                                     |
| `UnionToIntersection<U>` | Converts a union such as `A \| B` into an intersection `A & B`.                                                        |

The package also augments the global `JSON` interface so `JSON.parse` returns `unknown` instead of `any`.

Contributions
-------------

Contributions are most welcome. Please:

- Open issues and feature requests under the repository discussions.
- Follow the [`CONTRIBUTING.md`](./CONTRIBUTING.md).

Donations
---------

Support this project by becoming a financial contributor.

<table>
   <tr>
      <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_kofi.png" alt="Ko-fi" width="80px" height="80px"></td>
      <td><a href="https://ko-fi.com/daiyam" target="_blank">ko-fi.com/daiyam</a></td>
   </tr>
   <tr>
      <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_liberapay.png" alt="Liberapay" width="80px" height="80px"></td>
      <td><a href="https://liberapay.com/daiyam/donate" target="_blank">liberapay.com/daiyam/donate</a></td>
   </tr>
   <tr>
      <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_paypal.png" alt="PayPal" width="80px" height="80px"></td>
      <td><a href="https://paypal.me/daiyam99" target="_blank">paypal.me/daiyam99</a></td>
   </tr>
</table>

License
-------

Copyright &copy; 2026-present Baptiste Augrain

Licensed under the [MIT license](https://opensource.org/licenses/MIT).

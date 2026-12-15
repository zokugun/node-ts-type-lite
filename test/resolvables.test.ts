import type {
	AsyncIterableResolvable,
	AsyncResolvable,
	Resolvable,
	SyncIterableResolvable,
	SyncResolvable,
} from '#/index.d.ts';

import { expectTypeOf, it } from 'vitest';

it('resolvables', () => {
	type Value = (value: string) => number;

	expectTypeOf<AsyncResolvable<number, [id: string]>>()
		.toEqualTypeOf<((id: string) => Promise<number>) | Promise<number>>();
	expectTypeOf<SyncResolvable<number, [id: string]>>()
		.toEqualTypeOf<(id: string) => number>();
	expectTypeOf<Resolvable<number, [id: string]>>().toEqualTypeOf<
		((id: string) => number)
		| ((id: string) => Promise<number>)
		| Promise<number>
	>();
	expectTypeOf<Resolvable<Value>>().toEqualTypeOf<
		(() => Value)
		| (() => Promise<Value>)
		| Promise<Value>
	>();
	expectTypeOf<AsyncIterableResolvable<number>>()
		.toEqualTypeOf<(() => AsyncIterable<number>) | AsyncIterable<number>>();
	expectTypeOf<SyncIterableResolvable<number>>()
		.toEqualTypeOf<(() => Iterable<number>) | Iterable<number>>();
});

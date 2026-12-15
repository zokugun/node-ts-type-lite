import type {
	AnyAsyncFunction,
	AnyAsyncIterableFunction,
	AnySyncFunction,
	AnySyncIterableFunction,
	IsAsyncFunction,
	IsSyncFunction,
	LastParameterIsFunction,
	MaybePromise,
	NonCallable,
	NonPromise,
} from '#/index.d.ts';

import { expectTypeOf, it } from 'vitest';

it('functions', () => {
	type AsyncFn = (id: string) => Promise<number>;
	type SyncFn = (id: string) => number;
	type MixedFn = (id: string) => Promise<number> | number;
	type CallbackFn = (id: string, callback: () => void) => void;
	type OptionalCallbackFn = (id: string, callback?: () => void) => void;

	expectTypeOf<IsAsyncFunction<AsyncFn>>().toEqualTypeOf<AsyncFn>();
	expectTypeOf<IsAsyncFunction<MixedFn>>().toEqualTypeOf<never>();
	expectTypeOf<IsSyncFunction<SyncFn>>().toEqualTypeOf<SyncFn>();
	expectTypeOf<IsSyncFunction<MixedFn>>().toEqualTypeOf<never>();
	expectTypeOf<IsSyncFunction<CallbackFn>>().toEqualTypeOf<never>();
	expectTypeOf<LastParameterIsFunction<Parameters<OptionalCallbackFn>>>()
		.toEqualTypeOf<true>();
	expectTypeOf<LastParameterIsFunction<readonly [string?, (() => void)?]>>()
		.toEqualTypeOf<true>();
	expectTypeOf<MaybePromise<string>>().toEqualTypeOf<string | Promise<string>>();
	expectTypeOf<NonCallable<string | (() => void)>>().toEqualTypeOf<string>();
	expectTypeOf<NonPromise<string | Promise<number>>>().toEqualTypeOf<string>();
	expectTypeOf<IsSyncFunction<OptionalCallbackFn>>().toEqualTypeOf<never>();

	expectTypeOf<AnyAsyncFunction>()
		.toEqualTypeOf<(...args: readonly any[]) => Promise<unknown>>();
	expectTypeOf<AnySyncFunction>()
		.toEqualTypeOf<(...args: readonly any[]) => unknown>();
	expectTypeOf<AnyAsyncIterableFunction>()
		.toEqualTypeOf<(...args: any[]) => AsyncIterable<unknown>>();
	expectTypeOf<AnySyncIterableFunction>()
		.toEqualTypeOf<(...args: any[]) => Iterable<unknown>>();
});

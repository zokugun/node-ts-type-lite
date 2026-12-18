import type {
	AnyAsyncFunction,
	AnyAsyncIterableFunction,
	AnySyncFunction,
	AnySyncIterableFunction,
	AsyncFunctionFilter,
	SyncFunctionFilter,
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

	expectTypeOf<AsyncFunctionFilter<AsyncFn>>().toEqualTypeOf<AsyncFn>();
	expectTypeOf<AsyncFunctionFilter<MixedFn>>().toEqualTypeOf<never>();
	expectTypeOf<SyncFunctionFilter<SyncFn>>().toEqualTypeOf<SyncFn>();
	expectTypeOf<SyncFunctionFilter<MixedFn>>().toEqualTypeOf<never>();
	expectTypeOf<SyncFunctionFilter<CallbackFn>>().toEqualTypeOf<never>();
	expectTypeOf<LastParameterIsFunction<Parameters<OptionalCallbackFn>>>()
		.toEqualTypeOf<true>();
	expectTypeOf<LastParameterIsFunction<readonly [string?, (() => void)?]>>()
		.toEqualTypeOf<true>();
	expectTypeOf<MaybePromise<string>>().toEqualTypeOf<string | Promise<string>>();
	expectTypeOf<NonCallable<string | (() => void)>>().toEqualTypeOf<string>();
	expectTypeOf<NonPromise<string | Promise<number>>>().toEqualTypeOf<string>();
	expectTypeOf<SyncFunctionFilter<OptionalCallbackFn>>().toEqualTypeOf<never>();

	expectTypeOf<AnyAsyncFunction>()
		.toEqualTypeOf<(...args: readonly any[]) => Promise<unknown>>();
	expectTypeOf<AnySyncFunction>()
		.toEqualTypeOf<(...args: readonly any[]) => unknown>();
	expectTypeOf<AnyAsyncIterableFunction>()
		.toEqualTypeOf<(...args: any[]) => AsyncIterable<unknown>>();
	expectTypeOf<AnySyncIterableFunction>()
		.toEqualTypeOf<(...args: any[]) => Iterable<unknown>>();
});

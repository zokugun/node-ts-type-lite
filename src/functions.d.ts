export type MaybePromise<T> = Promise<T> | T;
export type NonPromise<T> = Exclude<T, Promise<unknown>>;

export type NonCallable<T> = Exclude<T, (...args: readonly unknown[]) => unknown>;

export type AsyncFunction<A extends readonly unknown[] = readonly any[], R = unknown> = (...args: A) => Promise<R>;
export type SyncFunction<A extends readonly unknown[] = readonly any[], R = unknown> = (...args: A) => NonPromise<R>;

export type AsyncFunctionFilter<Fn extends (...args: readonly any[]) => any> = [ReturnType<Fn>] extends [Promise<unknown>]
	? Fn
	: never;
export type SyncFunctionFilter<Fn extends (...args: readonly any[]) => any>
	= LastParameterIsFunction<Parameters<Fn>> extends true
		? never
		: Extract<ReturnType<Fn>, Promise<unknown>> extends never
			? Fn
			: never;

export type AnyAsyncFunction = (...args: readonly any[]) => Promise<unknown>;
export type AnySyncFunction = (...args: readonly any[]) => NonPromise<unknown>;

export type AnyAsyncIterableFunction = (...args: readonly any[]) => AsyncIterable<unknown>;
export type AnySyncIterableFunction = (...args: readonly any[]) => Iterable<unknown>;

type LastParameterIsFunction<T extends readonly any[]>
	= number extends T['length']
		? false
		: T['length'] extends 0
			? false
			: T extends readonly [infer First, ...infer Rest]
				? Rest['length'] extends 0
					? NonNullable<First> extends (...args: any[]) => any
						? true
						: false
					: LastParameterIsFunction<Rest>
				: T extends readonly [(infer First)?, ...infer Rest]
					? Rest['length'] extends 0
						? NonNullable<First> extends (...args: any[]) => any
							? true
							: false
						: LastParameterIsFunction<Rest>
					: false;

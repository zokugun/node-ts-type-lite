import type { NonPromise } from './functions.js';

export type Resolvable<T, Args extends unknown[] = []> = AsyncResolvable<T, Args> | SyncResolvable<T, Args>;

export type AsyncResolvable<T, Args extends unknown[] = []> = ((...args: Args) => Promise<T>) | Promise<T>;
export type SyncResolvable<T, Args extends unknown[] = []> = (...args: Args) => NonPromise<T>;

export type AsyncIterableResolvable<T> = (() => AsyncIterable<T>) | AsyncIterable<T>;
export type SyncIterableResolvable<T> = (() => Iterable<T>) | Iterable<T>;

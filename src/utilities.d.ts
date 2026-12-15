import type { AnyPrimitive, IsNever } from './basics.d.ts';

export type SimplifyJunction<T> =
	[BrandedPrimitive<T> | Extract<T, ((...args: never) => unknown) | (abstract new (...args: never) => unknown)>] extends [never]
		? { [k in keyof T]: T[k] }
		: T;

export type SimplifyUnion<T> = { [m in T as string]: m }[string];

export type UnionKeys<T> =
	| keyof T
	| ((T extends unknown ? () => keyof T : never) extends (() => infer k extends PropertyKey)
		? k
		: never);

export type UnionMember<T> =
	IsNever<T> extends true
		? never
		: (T extends any ? (member: () => T) => void : never) extends (member: infer Intersection) => void
			? Intersection extends () => (infer R)
				? R
				: never
			: never;

export type UnionToIntersection<U> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;

type BrandedPrimitive<T> = T extends AnyPrimitive
	? { [k in keyof T]: T[k] } extends AnyPrimitive ? never : T
	: never;

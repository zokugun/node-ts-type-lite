import type { AnyPrimitive, IsAny, IsNever } from './basics.d.ts';
import type { UnwrapBranded } from './tags.js';

export type Finite<T extends number = number> = T extends PositiveInfinity | NegativeInfinity ? never : IsNumericLiteral<T> extends true ? T : never;

export type Float<T = number> =
	T extends unknown
		? IsFloat<T> extends true ? T : never
		: never;

export type Integer<T = number> =
	T extends unknown
		? IsInteger<T> extends true ? T : never
		: never;

export type IsFloat<T> =
	IsAny<T> extends true
		? boolean
		: IsNever<T> extends true
			? false
			: IsFloatValue<UnwrapBranded<T>>;

export type IsInteger<T> =
	IsAny<T> extends true
		? boolean
		: IsNever<T> extends true
			? false
			: IsIntegerValue<UnwrapBranded<T>>;

export type IsNegative<T extends NumericPrimitive> =
	IsAny<T> extends true
		? boolean
		: IsNever<T> extends true
			? false
			: T extends NegativeSign<T> ? true : false;

export type IsNumericLiteral<T> = IsNumericLiteraInternal<LiteralPredicateInput<T>>;

export type IsPositive<T extends NumericPrimitive> =
	IsAny<T> extends true
		? boolean
		: IsNever<T> extends true
			? false
			: T extends PositiveSign<T> ? true : false;

export type Negative<T extends NumericPrimitive = number> = T extends NegativeInfinity ? never : NegativeSign<T>;

export type NegativeFloat<T extends number = number> = Negative<Float<T>>;

export type NegativeInfinity = -1e999;

export type NegativeInteger<T extends number = number> = Negative<Integer<T>>;

export type NonNegative<T extends NumericPrimitive = number> = T extends NegativeSign<T> | PositiveInfinity ? never : IsNumericLiteral<T> extends true ? T : never;

export type NonNegativeInteger<T extends number = number> = NonNegative<Integer<T>>;

export type Positive<T extends NumericPrimitive = number> = T extends PositiveInfinity ? never : PositiveSign<T>;

export type PositiveFloat<T extends number = number> = Positive<Float<T>>;

export type PositiveInfinity = 1e999;

export type PositiveInteger<T extends number = number> = Positive<Integer<T>>;

export type Zero = 0 | 0n;

type CollapseLiterals<T> = T extends AnyPrimitive
	? T extends infer Collapsed & {}
		? Collapsed
		: T
	: T;

type IsNumericLiteraInternal<T> = T extends number | bigint
	? `${number}` extends `${T}`
		? false
		: `${bigint}` extends `${T}`
			? false
			: true
	: false;

type IsFloatValue<T> = T extends number
	? `${T}` extends `${number}e+${number}`
		? false
		: `${T}` extends `${number}.${number}` | `${number}e-${number}`
			? true
			: false
	: false;

type IsIntegerValue<T> = T extends bigint
	? true
	: T extends number
		? `${T}` extends `${bigint}` | `${number}e+${number}` ? true : false
		: false;

type LiteralPredicateInput<T> = IsAny<T> extends true
	? unknown
	: IsNever<T> extends true
		? unknown
		: CollapseLiterals<UnwrapBranded<T>>;

type NegativeSign<T extends NumericPrimitive> = T extends Zero ? never : `${UnwrapBranded<T>}` extends `-${string}` ? T : never;

type NumericPrimitive = number | bigint;

type PositiveSign<T extends NumericPrimitive> = T extends Zero ? never : `${UnwrapBranded<T>}` extends `-${string}` ? never : IsNumericLiteral<T> extends true ? T : never;

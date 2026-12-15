import { expectTypeOf, it } from 'vitest';
import type {
	Finite,
	Float,
	Integer,
	IsFloat,
	IsInteger,
	IsNegative,
	IsPositive,
	Negative,
	NegativeFloat,
	NegativeInfinity,
	NegativeInteger,
	NonNegative,
	NonNegativeInteger,
	Positive,
	PositiveFloat,
	PositiveInfinity,
	PositiveInteger,
	Zero,
} from '#/index.d.ts';

it('numerics', () => {
	expectTypeOf<Finite<1 | 2 | PositiveInfinity | NegativeInfinity>>()
		.toEqualTypeOf<1 | 2>();
	expectTypeOf<Float<-1.5 | 0 | 2.5>>().toEqualTypeOf<-1.5 | 2.5>();
	expectTypeOf<Integer<-1.5 | 0 | 2>>().toEqualTypeOf<0 | 2>();
	expectTypeOf<IsFloat<1.5>>().toEqualTypeOf<true>();
	expectTypeOf<IsFloat<1>>().toEqualTypeOf<false>();
	expectTypeOf<IsFloat<any>>().toEqualTypeOf<boolean>();
	expectTypeOf<IsFloat<never>>().toEqualTypeOf<false>();
	expectTypeOf<IsInteger<1>>().toEqualTypeOf<true>();
	expectTypeOf<IsInteger<1.5>>().toEqualTypeOf<false>();
	expectTypeOf<IsInteger<1n>>().toEqualTypeOf<true>();
	expectTypeOf<IsInteger<any>>().toEqualTypeOf<boolean>();
	expectTypeOf<IsInteger<never>>().toEqualTypeOf<false>();
	expectTypeOf<IsNegative<-1 | 0 | 1>>().toEqualTypeOf<boolean>();
	expectTypeOf<IsNegative<0>>().toEqualTypeOf<false>();
	expectTypeOf<IsNegative<1>>().toEqualTypeOf<false>();
	expectTypeOf<IsNegative<any>>().toEqualTypeOf<boolean>();
	expectTypeOf<IsNegative<never>>().toEqualTypeOf<false>();
	expectTypeOf<Negative<-1 | 0 | 1 | -1n>>().toEqualTypeOf<-1 | -1n>();
	expectTypeOf<Negative<0>>().toBeNever;
	expectTypeOf<NegativeFloat<-1.5 | 0 | 2.5>>().toEqualTypeOf<-1.5>();
	expectTypeOf<NegativeInteger<-1.5 | -2 | 0 | 2>>().toEqualTypeOf<-2>();
	expectTypeOf<NegativeInfinity>().toEqualTypeOf<-1e999>();
	expectTypeOf<Negative<NegativeInfinity>>().toBeNever;
	expectTypeOf<NonNegative<-1 | 0 | 1 | 0n | 1n | PositiveInfinity>>()
		.toEqualTypeOf<0 | 1 | 0n | 1n>();
	expectTypeOf<NonNegativeInteger<-1.5 | 0 | 2>>().toEqualTypeOf<0 | 2>();
	expectTypeOf<Positive<-1 | 0 | 1 | 1n>>().toEqualTypeOf<1 | 1n>();
	expectTypeOf<PositiveFloat<-1.5 | 0.5 | 2>>().toEqualTypeOf<0.5>();
	expectTypeOf<PositiveInteger<-1 | 0 | 2>>().toEqualTypeOf<2>();
	expectTypeOf<Positive<number>>().toBeNever;
	expectTypeOf<Positive<PositiveInfinity>>().toBeNever;
	expectTypeOf<PositiveInfinity>().toEqualTypeOf<1e999>();
	expectTypeOf<Zero>().toEqualTypeOf<0 | 0n>();
	expectTypeOf<IsPositive<1>>().toEqualTypeOf<true>();
	expectTypeOf<IsPositive<0>>().toEqualTypeOf<false>();
	expectTypeOf<IsPositive<-1>>().toEqualTypeOf<false>();
	expectTypeOf<IsPositive<-1 | 0 | 1>>().toEqualTypeOf<boolean>();
	expectTypeOf<IsPositive<any>>().toEqualTypeOf<boolean>();
	expectTypeOf<IsPositive<never>>().toEqualTypeOf<false>();
});

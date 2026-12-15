import { expectTypeOf, it } from 'vitest';
import type {
	SimplifyJunction,
	SimplifyUnion,
	UnionToIntersection,
} from '#/index.d.ts';

it('utilities', () => {
	expectTypeOf<SimplifyJunction<{ left: string } & { right: number }>>()
		.toEqualTypeOf<{ left: string; right: number }>();
	expectTypeOf<SimplifyUnion<'left' | 'right'>>()
		.toEqualTypeOf<'left' | 'right'>();
	expectTypeOf<UnionToIntersection<{ left: string } | { right: number }>>()
		.toEqualTypeOf<{ left: string } & { right: number }>();
});

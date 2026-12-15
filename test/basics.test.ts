import type {
	AnyPrimitive,
	MaybeArray,
	Primitive,
} from '#/index.d.ts';

import { expectTypeOf, it } from 'vitest';

it('basics', () => {
	expectTypeOf<MaybeArray<number>>().toEqualTypeOf<number | number[]>();
	expectTypeOf<AnyPrimitive>().toEqualTypeOf<
		null | undefined | string | number | boolean | symbol | bigint
	>();
	expectTypeOf<Primitive>().toEqualTypeOf<
		string | number | boolean | bigint
	>();
});

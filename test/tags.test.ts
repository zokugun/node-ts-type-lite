import { expectTypeOf, it } from 'vitest';
import type {
	Flavor,
	GetTagMetadata,
	Tag,
	TagContainer,
	Tagged,
	UnwrapBranded,
	UnwrapTagged,
} from '#/index.d.ts';

it('tags', () => {
	type UserId = Tagged<string, 'database'>;

	expectTypeOf<Tag<'database', never>>()
		.toEqualTypeOf<TagContainer<{ database: never }>>();
	expectTypeOf<UserId>().toEqualTypeOf<string & Tag<'database', never>>();
	expectTypeOf<Flavor<string, 'database'>>()
		.toEqualTypeOf<string & Partial<Tag<'database', unknown>>>();
	expectTypeOf<GetTagMetadata<UserId, 'database'>>().toBeNever;
	expectTypeOf<UnwrapBranded<UserId>>().toEqualTypeOf<string>();
	expectTypeOf<UnwrapTagged<UserId>>().toEqualTypeOf<string>();
});

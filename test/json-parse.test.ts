import type {} from '#/index.d.ts';

import { expectTypeOf, it } from 'vitest';

it('JSON.parse', () => {
	expectTypeOf(JSON.parse('{"value": 1}')).toEqualTypeOf<unknown>();
});

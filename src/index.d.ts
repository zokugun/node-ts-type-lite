/// <reference path="json-parse.d.ts" />

export type {
	AnyPrimitive,
	BoxedPrimitive,
	IsAny,
	IsNever,
	MaybeArray,
	Numeric,
	Primitive,
} from './basics.d.ts';

export type {
	AnyAsyncFunction,
	AnyAsyncIterableFunction,
	AnySyncFunction,
	AnySyncIterableFunction,
	IsAsyncFunction,
	IsSyncFunction,
	LastParameterIsFunction,
	MaybePromise,
	NonCallable,
	NonPromise,
} from './functions.js';

export type {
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
	Zero
} from './numerics.d.ts';

export type {
	AsyncIterableResolvable,
	AsyncResolvable,
	Resolvable,
	SyncIterableResolvable,
	SyncResolvable,
} from './resolvables.js';

export type {
	Flavor,
	GetTagMetadata,
	Tag,
	TagContainer,
	Tagged,
	UnwrapBranded,
	UnwrapTagged,
} from './tags.js';

export type {
	SimplifyJunction,
	SimplifyUnion,
	UnionToIntersection,
} from './utilities.d.ts';

import type { AnyPrimitive, IsAny, IsNever } from './basics.js';
import type { UnionKeys, UnionMember } from './utilities.js';

export type Flavor<T, TagName extends PropertyKey> = T & Partial<Tag<TagName, unknown>>;

export type GetTagMetadata<T extends Tag<TagName, unknown>, TagName extends PropertyKey> = T[typeof TAG][TagName];

export type Tag<TagName extends PropertyKey, TagMetadata> = TagContainer<{ [k in TagName]: TagMetadata }>;

export type TagContainer<Token> = {	readonly [TAG]: Token };

export type Tagged<T, TagName extends PropertyKey, TagMetadata = never> = T & Tag<TagName, TagMetadata>;

export type UnwrapBranded<T> =
	IsAny<T> extends true
		? any
		: IsNever<T> extends true
			? never
			: T extends AnyPrimitive
				? UnwrapPrimitiveProperties<CollapseLiterals<T extends TagContainer<unknown> ? UnwrapTagged<T> : T>, AnyPrimitive>
				: T;

export type UnwrapTagged<T extends TagContainer<any>> = RemoveAllTags<T>;

declare const TAG: unique symbol;

type RemoveAllTags<T> = T extends TagContainer<any>
	? RemoveAllTags<UnionMember<RemoveTag<T>>>
	: T;

type RemoveNamedTag<Value extends TagContainer<unknown>> = {
	[Name in keyof Value[typeof TAG]]: Value extends infer Underlying & Tag<Name, Value[typeof TAG][Name]>
		? [Underlying] extends [Value] ? never : Underlying
		: never
}[keyof Value[typeof TAG]];

type RemoveTag<Value extends TagContainer<unknown>> = Value extends infer Underlying & TagContainer<Value[typeof TAG]>
	? [Underlying] extends [Value] ? RemoveNamedTag<Value> : Underlying
	: RemoveNamedTag<Value>;

type UnwrapPrimitiveProperties<Value, Base> = Value extends infer Unbranded & Pick<Value, Exclude<keyof Value, UnionKeys<Base>>>
	? Unbranded
	: Value;

type CollapseLiterals<T> = T extends AnyPrimitive
	? T extends infer Collapsed & {}
		? Collapsed
		: T
	: T;

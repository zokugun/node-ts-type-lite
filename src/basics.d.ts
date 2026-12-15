export type AnyPrimitive =
	| Primitive
	| null
	| symbol
	| undefined;

export type BoxedPrimitive = BigInt | Boolean | Number | String;

export type IsAny<T> = 0 extends 1 & NoInfer<T> ? true : false;

export type IsNever<T> = [T] extends [never] ? true : false;

export type MaybeArray<T> = T | T[];

export type Numeric = bigint | BigInt | number | Number;

export type Primitive = boolean | bigint | number | string;

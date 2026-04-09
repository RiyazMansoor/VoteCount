
export type Integer = number;
export type Float = number;
export type StrId = string;
export type Sexes = "male" | "female";

export type CodeId = {
	code: StrId
};

export function findByCodedId<T extends CodeId>(code: StrId, list: T[]): T | undefined {
	return list.find((t: T) => code == t.code);
};


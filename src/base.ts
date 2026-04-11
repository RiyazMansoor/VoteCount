
export type IntegerT = number;
export type FloatT = number;
export type StrIdT = string;
export type IntIdT = string;

export type GeoCoords = { 
	long: FloatT, 
	lati: FloatT, 
};

export type CodeMap = Map<StrIdT, StrIdT[]>;

export const Sexes = [ "male", 'female' ] as const;
export type SexesT = (typeof Sexes)[number] ;

export const Parties = [ "MDP", "PNC", "AP", "JP", "MDA", "IND" ] as const;
export type PartiesT = (typeof Parties)[number] ;

export type CodeId = {
	code: StrIdT
};


export function findByCodeId<T extends CodeId>(code: StrIdT, list: T[]): T | undefined {
	return list.find((t: T) => code == t.code);
};

// creates an object from the keys of an array mapped to zero
export function toObject(keys: readonly string[]): Record<string, IntegerT> {
	return Object.fromEntries(keys.map(key => [key, 0]));
};

export function upSum(keys: readonly StrIdT[], dataRecord: Record<StrIdT, IntegerT>): Record<StrIdT, IntegerT> {
	const record: Record<string, IntegerT> = Object.fromEntries(keys.map(key => [key, 0]));
	// Object.entries(dataRecord).forEach(([strIdV, intV]) => {
	// 	const candidate = findByCodeId(k, CandidateList) as unknown as Candidate;
	// 	record[candidate.partyCode] += v;
	// });
	return record;
};





export type IntegerT = number;
export type FloatT = number;
export type StrIdT = string;
export type IntIdT = string;

export type CodeMap = Record<StrIdT, StrIdT[]>;

export const Coords: string[] = [ "long", 'lati' ] as const;
export type GeoCoords = Record<typeof Coords[number], FloatT>;

export const Sexes: string[] = [ "male", 'female' ] as const;
export type SexesT = Record<typeof Sexes[number], IntegerT>; 

export const Parties: string[] = [ "MDP", "PNC", "AP", "JP", "MDA", "IND" ] as const;
export type PartiesT = Record<typeof Parties[number], IntegerT> ;

export type CodeId = {
	code: StrIdT
};


// creates an object from the keys of an array mapped to zero
export function toObject(keys: readonly StrIdT[]): Record<StrIdT, IntegerT> {
	return Object.fromEntries(keys.map(key => [key, 0]));
};

export function upSum(parent: Record<StrIdT, IntegerT>, child: Record<StrIdT, IntegerT>): void {
	Object.keys(child).forEach((key) => parent[key] += child[key]);
};


export function save<T extends CodeId>(t: T, keyPrefix: string, cache: Record<StrIdT, T>): void {
	localStorage.setItem(`${keyPrefix}${t.code}`, JSON.stringify(t));
	cache[t.code] = t;
};

export function load<T extends CodeId>(code: StrIdT, keyPrefix: string, cache: Record<StrIdT, T>): T | undefined {
    if (!cache.hasOwnProperty(code)) {
        const json = localStorage.getItem(`${keyPrefix}${code}`);
        if (!json) return undefined;
        cache[code] = JSON.parse(json) as T;
    };
    return cache[code];
};



import { Integer, Float, StrId, CodeId } from "./base";

export enum RegionType { City, Atoll, Country };
export enum IslandType { Inhabited, Resort, Industrial, City };

export type RegionInfo = CodeId & {
	regionType: RegionType,
	nameEn: string,
	nameMv: string,
};
export const RegionList: RegionInfo[] = [];

export type IslandInfo = CodeId & {
	islandType: IslandType,
	nameEn: string,
	nameMv: string,
	regionCode: StrId,
};
export const IslandList: IslandInfo[] = [];

export type Location = CodeId & {
	islandCode: StrId,
	address: string,
	coords: {
		long: Float,
		lati: Float,
	},
};
export const LocationList: Location[] = [];


export type Party = CodeId & {
	nameEn: string,
	nameMv: string,
	logoUrl: string,
};
export const PartyList: Party[] = [];


export type Candidate = CodeId & {
	nameEn: string,
	nameMv: string,
	partyCode: StrId,
};
export const CandidateList = [];


export type Election = CodeId & {
	code: StrId,
	nameEn: string,
	nameMv: string,
	candidateCodes: StrId[],
	winnerCount: Integer,
};
export const ElectionList: Election[] = [];


export type Box = CodeId & {
	locationCode: StrId,
	voters: {
		male: Integer,
		female: Integer,
	},
	electionCode: StrId,
};
export const BoxList: Box[] = [];



import { IntegerT, StrIdT, CodeId, SexesT, PartiesT, GeoCoords, CodeMap, IntIdT } from "./base";

export enum PriRegionType { City, Atoll, Country };
export enum SecRegionType { Inhabited, Resort, Industrial, City };

export type PriRegion = CodeId & {
	priRegionType: PriRegionType,
	nameEn: string,
	nameMv: string,
};
export const PriRegionMap: Map<StrIdT, PriRegion> = new Map();

export type SecRegion = CodeId & {
	secRegionType: SecRegionType,
	nameEn: string,
	nameMv: string,
	priRegionCode: StrIdT,
};
export const SecRegionMap: Map<StrIdT, SecRegion> = new Map();
export const PriRegionToSecRegionCodeMap: CodeMap = new Map();

export type Location = CodeId & {
	secRegionCode: StrIdT,
	address: string,
	coords: GeoCoords,
};
export const LocationMap: Map<StrIdT, Location> = new Map();
export const SecRegionToLocationCodeMap: CodeMap = new Map();


export type Party = CodeId & {
	nameEn: string,
	nameMv: string,
	logoUrl: string,
};
export const PartyMap: Map<StrIdT, Party> = new Map();


export type Candidate = CodeId & {
	nameEn: string,
	nameMv: string,
	partyCode: PartiesT,
};
export const CandidateMap: Map<StrIdT, Candidate> = new Map();
export const PartyToCandidateCodeMap: CodeMap = new Map();


export type Election = CodeId & {
	nameEn: string,
	nameMv: string,
	candidateNumbers: Record<IntIdT, StrIdT>,	// ElectionsMv assigned candidate ordinal number to candidate identifier
	// ONLY for constituencies, seat codes
	seatRegionCodes?: {
		pri: StrIdT,			// city or atoll
		sec: StrIdT[],			// can be multiple islands
	},
	winnerCount: IntegerT,		// constituency elections can have more than 1 winner
};
export const ElectionMap: Map<StrIdT, Election> = new Map();


export type BallotBox = CodeId & {
	electionCode: StrIdT,
	locationCode: StrIdT,
	voters: Record<IntIdT, IntegerT>,
};
export const BallotBoxMap: Map<StrIdT, BallotBox> = new Map();
export const ElectionToBallotBoxCodeMap: CodeMap = new Map();


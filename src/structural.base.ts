
import { IntegerT, StrIdT, CodeId, PartiesT, GeoCoords, CodeMap, IntIdT, SexesT } from "./base";

export enum PriRegionType { City, Atoll, Country };
export enum SecRegionType { Inhabited, Resort, Industrial, City };

export type PriRegion = CodeId & {
	priRegionType: PriRegionType,
	nameEn: string,
	nameMv: string,
};
export const PriRegionRec: Record<StrIdT, PriRegion> = {};

export type SecRegion = CodeId & {
	secRegionType: SecRegionType,
	nameEn: string,
	nameMv: string,
	priRegionCode: StrIdT,
};
export const SecRegionRec: Record<StrIdT, SecRegion> = {};
export const PriRegionToSecRegionCodeRec: CodeMap = {};

export type Location = CodeId & {
	secRegionCode: StrIdT,
	address: string,
	coords: GeoCoords,
};
export const LocationRec: Record<StrIdT, Location> = {};
export const SecRegionToLocationCodeRec: CodeMap = {};


export type Party = CodeId & {
	nameEn: string,
	nameMv: string,
	logoUrl: string,
};
export const PartyRec: Record<StrIdT, Party> = {};


export type Candidate = CodeId & {
	nameEn: string,
	nameMv: string,
	partyCode: StrIdT,
};
export const CandidateRec: Record<StrIdT, Candidate> = {};
export const PartyToCandidateCodeRec: CodeMap = {};


export type Election = CodeId & {
	nameEn: string,
	nameMv: string,
	candidateNumbers: Record<IntIdT, StrIdT>,	// ElectionsMv assigned candidate ordinal number to candidate identifier
	// ONLY for constituencies, seat codes
	seat?: {
		regionCodes: {
			pri: StrIdT,			// city or atoll
			sec: StrIdT[],			// can be multiple islands
		},
		winnerCount?: IntegerT,		// constituency elections can have more than 1 winner
	},
};
export const ElectionRec: Record<StrIdT, Election> = {};
export const ElectionToBallotBoxCodeRec: CodeMap = {};


export type BallotBox = CodeId & {
	electionCode: StrIdT,
	locationCode: StrIdT,
	votersEligible: SexesT,
};
export const BallotBoxRec: Record<StrIdT, BallotBox> = {};


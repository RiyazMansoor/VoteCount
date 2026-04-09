
import { Integer, Float, StrId, CodeId, Sexes } from "./base";



export type BoxResult = CodeId & {
	votesInvalid: Integer,
	votesValid: Integer,
	votesBySex: Record<Sexes, Integer>,
	votesByCandidate: Record<StrId, Integer>,
	parityChecked: boolean,
};

export function boxParityCheck(boxResult: BoxResult): boolean {
	const votesBySex = boxResult.votesBySex;
	if (votesBySex.male + votesBySex.female != boxResult.votesValid) {
		return false;
	};
	const votedValid: Integer = Object.values(boxResult.votesByCandidate).reduce((cv, tv) => tv += cv, 0);
	if (boxResult.votesValid != votedValid) {
		return false;
	};
	return true;
};

export const BoxResultList: BoxResult[] = [];



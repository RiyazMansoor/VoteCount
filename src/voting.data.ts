
import { BallotBoxResult } from "./ballotbox.results";
import { IntegerT,  StrIdT, toObject, Parties } from "./base";
import { BallotBox, BallotBoxMap, CandidateMap, Location, LocationMap,  } from "./structural.base";



type ComputedBallotBoxResult = BallotBoxResult & {
	votesByParty: Record<StrIdT, IntegerT>,
	subRegionCode: StrIdT,
};

export const ComputedBallotBoxResultMap: Map<StrIdT, ComputedBallotBoxResult> = new Map();


function computeBallotBox(boxResult: BallotBoxResult): ComputedBallotBoxResult {
	const ballotbox: BallotBox = BallotBoxMap.get(boxResult.code)!;
	const location: Location = LocationMap.get(ballotbox.locationCode)!;
	const partyVotes: Record<string, IntegerT> = toObject(Parties);
	Object.entries(boxResult.votesByCandidate).forEach(([candidateCode, candidateVotes]) => {
		const candidate = CandidateMap.get(candidateCode)!;
		partyVotes[candidate.partyCode] += candidateVotes;
	});
	const computedBallotBoxResult: ComputedBallotBoxResult = Object.assign(structuredClone(boxResult), {
		votesByParty: partyVotes,
		subRegionCode: location.secRegionCode
	});
	return computedBallotBoxResult;
};

function computeElection(electionCode: StrIdT) {

};




/*
Election:
  bySex
  byCandidate
  byParty
  byMigration
*/

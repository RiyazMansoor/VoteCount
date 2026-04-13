
import { BallotBoxResult } from "./ballotbox.results";
import { IntegerT,  StrIdT, toObject, Parties, save, load, upSum, Sexes } from "./base";
import { BallotBox, BallotBoxRec, CandidateRec, Election, ElectionRec, ElectionToBallotBoxCodeRec, Location, LocationRec,  } from "./structural.base";



type ComputedBallotBoxResult = BallotBoxResult & {
	votesEligible: IntegerT,
	votesByParty: Record<StrIdT, IntegerT>,
	subRegionCode: StrIdT,
	// for consitituency seats
	isMigrant: boolean,
};

const ComputedBallotBoxResultSavePrefix = "ComputedBallotBoxResult-";
export const ComputedBallotBoxResultCache: Record<StrIdT, ComputedBallotBoxResult> = {};

function addComputedBallotBoxResult(computedBallotBoxResult: ComputedBallotBoxResult): void {
	save(computedBallotBoxResult, ComputedBallotBoxResultSavePrefix, ComputedBallotBoxResultCache);
};

export function getComputedBallotBoxResult(code: StrIdT): ComputedBallotBoxResult | undefined {
	return load(code, ComputedBallotBoxResultSavePrefix, ComputedBallotBoxResultCache);
};

export function computeBallotBoxResult(boxResult: BallotBoxResult): ComputedBallotBoxResult {
	const ballotbox: BallotBox = BallotBoxRec[boxResult.code]!;
	const partyVotes: Record<string, IntegerT> = toObject(Parties);
	Object.entries(boxResult.votesByCandidate).forEach(([candidateCode, candidateVotes]) => {
		const candidate = CandidateRec[candidateCode]!;
		partyVotes[candidate.partyCode] += candidateVotes;
	});
	const location: Location = LocationRec[ballotbox.locationCode]!;
	const election: Election = ElectionRec[ballotbox.electionCode]!;
	const computedBallotBoxResult: ComputedBallotBoxResult = Object.assign(structuredClone(boxResult), {
		votesEligible: ballotbox.votersEligible.male + ballotbox.votersEligible.female,
		votesByParty: partyVotes,
		subRegionCode: location.secRegionCode,
		isMigrant: (election.seat?.regionCodes.sec.indexOf(location.secRegionCode) ?? -1) >= 0,
	});
	addComputedBallotBoxResult(computedBallotBoxResult);
	return computedBallotBoxResult;
};


export type ComputedElectionResult = Omit<ComputedBallotBoxResult, "subRegionCode" | "isMigrant"> & {
	votesEligibleTotal: IntegerT,
	ballotBoxPlaced: IntegerT,
	ballotBoxProcessed: IntegerT,
	candidatesByVote: [StrIdT, IntegerT][],
	//// constituency seat elections
	winnerCount: IntegerT,
	votedConstituencyResidents: IntegerT,
	votedConstituencyMigrants: IntegerT,
	votedConstituencyEligibleResidents: IntegerT,
	votedConstituencyEligibleMigrants: IntegerT,
};

const ComputedElectionResultSavePrefix = "ComputedElectionResult-";
export const ComputedElectionResultCache: Record<StrIdT, ComputedElectionResult> = {};

function addComputedElectionResult(computedElectionResult: ComputedElectionResult): void {
	save(computedElectionResult, ComputedBallotBoxResultSavePrefix, ComputedElectionResultCache);
};

export function getComputedElectionResult(code: StrIdT): ComputedElectionResult | undefined {
	return load(code, ComputedElectionResultSavePrefix, ComputedElectionResultCache);
};

function computeElection(electionCode: StrIdT): ComputedElectionResult {
	const election: Election = ElectionRec[electionCode]!;
	const ballotBoxCodes: StrIdT[] = ElectionToBallotBoxCodeRec[electionCode]!;
	const votesEligibleTotal: IntegerT = ballotBoxCodes
		.map((ballotBoxCode) => BallotBoxRec[ballotBoxCode]!.votersEligible)
		.reduce((total, {m, f}) => total + m + f, 0);
	const computedBallotBoxResults: ComputedBallotBoxResult[] = ballotBoxCodes
		.map((ballotBoxCode) => getComputedBallotBoxResult(ballotBoxCode))
		.filter((computedBallotBoxResult) => computedBallotBoxResult != undefined);
	const electionResult: ComputedElectionResult = {
		code: election.code,
		votesEligibleTotal: votesEligibleTotal,
		votesInvalid: 0,
		votesValid: 0,
		votesBySex: toObject(Sexes),
		votesByCandidate: toObject(Object.values(election.candidateNumbers)),
		votesEligible: 0,
		votesByParty: toObject(Parties),
		ballotBoxPlaced: ballotBoxCodes.length,
		ballotBoxProcessed: computedBallotBoxResults.length,
		candidatesByVote: [],
		//// constituency seat elections
		winnerCount: election.seat?.winnerCount ?? 1,
		votedConstituencyResidents: 0,
		votedConstituencyMigrants: 0,
		votedConstituencyEligibleResidents: 0,
		votedConstituencyEligibleMigrants: 0,
	};
	computedBallotBoxResults.forEach((computedBallotBoxResult) => {
		electionResult.votesInvalid += computedBallotBoxResult.votesInvalid;
		electionResult.votesValid += computedBallotBoxResult.votesValid;
		upSum(electionResult.votesBySex, computedBallotBoxResult.votesBySex);
		upSum(electionResult.votesByCandidate, computedBallotBoxResult.votesByCandidate);
		electionResult.votesEligible += computedBallotBoxResult.votesEligible;
		upSum(electionResult.votesByParty, computedBallotBoxResult.votesByParty);
		//// constituency seat elections
		electionResult.votedConstituencyResidents += computedBallotBoxResult.isMigrant ? 0 : computedBallotBoxResult.votesValid;
		electionResult.votedConstituencyMigrants += computedBallotBoxResult.isMigrant ? computedBallotBoxResult.votesValid : 0;
		electionResult.votedConstituencyEligibleResidents += computedBallotBoxResult.isMigrant ? 0 : computedBallotBoxResult.votesEligible;
		electionResult.votedConstituencyEligibleMigrants += computedBallotBoxResult.isMigrant ? computedBallotBoxResult.votesEligible : 0;
	});
	electionResult.candidatesByVote = Object.entries(electionResult.votesByCandidate);
	electionResult.candidatesByVote.sort((a, b) => b[1] - a[1]);
	const votesExhaustedFraction = electionResult.votesEligible / electionResult.votesEligible;
	
	addComputedElectionResult(electionResult);
	return electionResult;
};




/*
Election:
  bySex
  byCandidate
  byParty
  byMigration
*/

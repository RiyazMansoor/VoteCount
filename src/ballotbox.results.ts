import { CodeId, IntegerT, IntIdT, StrIdT } from "./base";
import { BallotBoxMap, ElectionMap } from "./structural.base";


export type BallotBoxResult = CodeId & {
    votesInvalid: IntegerT,
    votesValid: IntegerT,
    votesBySex: {
        male: IntegerT,
        female: IntegerT,
    },
    votesByCandidate: Record<IntIdT, IntegerT>,
};

// box data check before saving into dataset
// TODO: raise error for user
function boxParityCheck(boxResult: BallotBoxResult): boolean {
    // check if votes by sex tallies to total
    const votesBySex = boxResult.votesBySex;
    if (votesBySex.male + votesBySex.female != boxResult.votesValid) {
        return false;
    };
    // check if valid votes tally to candidae votes
    const votedValid: IntegerT = Object.values(boxResult.votesByCandidate).reduce((cv, tv) => tv += cv, 0);
    if (boxResult.votesValid != votedValid) {
        return false;
    };
    // check if ballot box code is valid
    const ballotbox = BallotBoxMap.get(boxResult.code);
    if (!ballotbox) {
        return false;
    };
    // check if candidate numbers are valid
    const votedCandidateNumbers: IntIdT[] = Object.keys(boxResult.votesByCandidate);
    const electionCandidateNumbers: IntIdT[] = Object.keys(ElectionMap.get(ballotbox.electionCode)!.candidateNumbers);
    for (const candidateNumber of votedCandidateNumbers) {
        if (electionCandidateNumbers.indexOf(candidateNumber) < 0) {
            return false;
        };
    };
    return true;
};


const BallotBoxResultSavePrefix = "BallotBoxResult-";

export function addBallotBoxResult(ballotBoxResult: BallotBoxResult): void {
    const passed = boxParityCheck(ballotBoxResult);
    if (passed) {
        localStorage.setItem(`${BallotBoxResultSavePrefix}${ballotBoxResult.code}`, JSON.stringify(ballotBoxResult));
    };
};

export function getBallotBoxResult(code: StrIdT): BallotBoxResult | undefined {
    const json = localStorage.getItem(`${BallotBoxResultSavePrefix}${code}`);
    if (!json) return undefined;
    return JSON.parse(json) as BallotBoxResult;
};



import { FloatT, IntegerT, IntIdT, StrIdT } from "./base";
import { ComputedElectionResult } from "./voting.data";

export enum CandidateStatus { Early, Undecided, Likely, Winner };


export function predictWinner(electionResult: ComputedElectionResult): Record<StrIdT, CandidateStatus> {
    const results: Record<StrIdT, CandidateStatus> = {};
    const votersTotal = electionResult.votesEligibleTotal;
    const votersExhausted = electionResult.votesEligible;
    const votersExhaustedFrac = votersExhausted / votersTotal;
    // for prediction and winners
    const votersRemaining = votersTotal - votersExhausted;
    const votesCompeting = electionResult.candidatesByVote[electionResult.winnerCount][1];
    // for prediction
    const RATE_GAP = 0.05; // 5%
    const passedThreshold = hasPassedThreshold(votersTotal, votersExhaustedFrac);
    if (passedThreshold) {
        for (let i = 0; i < electionResult.winnerCount; i++) {
            if ((electionResult.candidatesByVote[i][1] - votesCompeting) / electionResult.votesValid > RATE_GAP) {
                results[electionResult.candidatesByVote[i][0]] = CandidateStatus.Likely;
            };
        };
    };
    // for outright winners
    for (let i = 0; i < electionResult.winnerCount; i++) {
        if (electionResult.candidatesByVote[i][1] < votesCompeting + votersRemaining) {
            results[electionResult.candidatesByVote[i][0]] = CandidateStatus.Winner;
        };
    };

    return results;
};


function hasPassedThreshold(votersTotal: IntegerT, votersExhaustedFrac: FloatT): boolean {
    const thresholds: [IntegerT, FloatT][] = [
        [      0, 0.50 ],
        [    400, 0.45 ],
        [   1000, 0.40 ],
        [   3000, 0.35 ],
        [  10000, 0.30 ],
        [  30000, 0.25 ],
        [ 100000, 0.20 ],
    ];
    return thresholds.some(([total, frac]) => votersTotal >= total && votersExhaustedFrac >= frac);
};


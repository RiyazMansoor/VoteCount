
import { 
    PriRegionType, PriRegion, PriRegionRec, 
    SecRegionType, SecRegion, SecRegionRec, 
    PriRegionToSecRegionCodeRec, SecRegionToLocationCodeRec,
    Location, LocationRec,
    Party, PartyRec, 
    Candidate, CandidateRec, PartyToCandidateCodeRec, 
    Election, ElectionRec,
    BallotBox, BallotBoxRec, ElectionToBallotBoxCodeRec,
} from "./structural.base";


const PriRegionList: PriRegion[] = [
    { code: "MC", priRegionType: PriRegionType.City, nameEn: "Maale City", nameMv: "" },
    { code: "AC", priRegionType: PriRegionType.City, nameEn: "Addu City", nameMv: ""},
];

const SecRegionList: SecRegion[] = [
    { code: "MC-V0", secRegionType: SecRegionType.Inhabited, nameEn: "Vilingili", nameMv: "", priRegionCode: "MC" },
    { code: "MC-M0", secRegionType: SecRegionType.Inhabited, nameEn: "Maale", nameMv: "", priRegionCode: "MC" },
    { code: "MC-H0", secRegionType: SecRegionType.Inhabited, nameEn: "HulhuMaale 1", nameMv: "", priRegionCode: "MC" },
    { code: "MC-H1", secRegionType: SecRegionType.Inhabited, nameEn: "HulhuMaale 2", nameMv: "", priRegionCode: "MC" },
];

const LocationList: Location[] = [
    { code: "MC-M0-Ahmadiyya", secRegionCode: "MC-M0", address: "Ahmadiyya School", coords: { long: 1, lati: 1 } },
    { code: "MC-M0-Giyasuddeen", secRegionCode: "MC-M0", address: "Giyasuddeen School", coords: { long: 1, lati: 1 } },
    { code: "MC-M0-Dharmavantha", secRegionCode: "MC-M0", address: "Dharmavantha School", coords: { long: 1, lati: 1 } },
    { code: "MC-M0-CityHall", secRegionCode: "MC-M0", address: "City Hall", coords: { long: 1, lati: 1 } },
];

const PartyList: Party[] = [];

const CandidateList: Candidate[] = [];

const ElectionList: Election[] = [];

const BallotBoxList: BallotBox[] = [];


////

function prepData(): void {
    PriRegionList.forEach((priRegion) => PriRegionRec[priRegion.code] = priRegion);
    SecRegionList.forEach((secRegion) => SecRegionRec[secRegion.code] = secRegion);
    LocationList.forEach((location) => LocationRec[location.code] = location);
    //
    PartyList.forEach((party) => PartyRec[party.code] = party);
    CandidateList.forEach((candidate) => CandidateRec[candidate.code] = candidate);
    //
    ElectionList.forEach((election) => ElectionRec[election.code] = election);
    BallotBoxList.forEach((ballotbox) => BallotBoxRec[ballotbox.code] = ballotbox);
    ////
    PriRegionList.forEach((pr) => PriRegionToSecRegionCodeRec[pr.code] = []);
    SecRegionList.forEach((sr) => PriRegionToSecRegionCodeRec[sr.priRegionCode]!.push(sr.code));
    //// physical locations
    SecRegionList.forEach((sr) => SecRegionToLocationCodeRec[sr.code] = []);
    LocationList.forEach((loc) => SecRegionToLocationCodeRec[loc.secRegionCode]!.push(loc.code));
    ////
    PartyList.forEach((party) => PartyToCandidateCodeRec[party.code] = []);
    CandidateList.forEach((candidate) => PartyToCandidateCodeRec[candidate.partyCode]!.push(candidate.code));
    ////
    ElectionList.forEach((election) => ElectionToBallotBoxCodeRec[election.code] = []);
    BallotBoxList.forEach((ballotbox) => ElectionToBallotBoxCodeRec[ballotbox.electionCode]!.push(ballotbox.code));
    //////
    const invalidKeys: string[] = [];
    invalidKeys.push(...SecRegionList.map((secRegion) => secRegion.priRegionCode).filter((priRegionCode) => !PriRegionRec.hasOwnProperty(priRegionCode)));
    invalidKeys.push(...LocationList.map((location) => location.secRegionCode).filter((secRegionCode) => !SecRegionRec.hasOwnProperty(secRegionCode)));
    invalidKeys.push(...CandidateList.map((candidate) => candidate.partyCode).filter((partyCode) => !PartyRec.hasOwnProperty(partyCode)));
    invalidKeys.push(...BallotBoxList.map((ballotbox) => ballotbox.electionCode).filter((electionCode) => !ElectionRec.hasOwnProperty(electionCode)));
    console.log(invalidKeys);
    // TODO throw error if invalidKeys exist;
};


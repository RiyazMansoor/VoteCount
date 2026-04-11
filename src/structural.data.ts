
import { 
    PriRegionType, PriRegion, PriRegionMap, 
    SecRegionType, SecRegion, SecRegionMap, 
    PriRegionToSecRegionCodeMap, SecRegionToLocationCodeMap,
    Location, LocationMap,
    Party, PartyMap, 
    Candidate, CandidateMap, PartyToCandidateCodeMap, 
    Election, ElectionMap,
    BallotBox, BallotBoxMap, ElectionToBallotBoxCodeMap,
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
    PriRegionList.forEach((priRegion) => PriRegionMap.set(priRegion.code, priRegion));
    SecRegionList.forEach((secRegion) => SecRegionMap.set(secRegion.code, secRegion));
    LocationList.forEach((location) => LocationMap.set(location.code, location));
    //
    PartyList.forEach((party) => PartyMap.set(party.code, party));
    CandidateList.forEach((candidate) => CandidateMap.set(candidate.code, candidate));
    //
    ElectionList.forEach((election) => ElectionMap.set(election.code, election));
    BallotBoxList.forEach((ballotbox) => BallotBoxMap.set(ballotbox.code, ballotbox));
    ////
    PriRegionList.forEach((pr) => PriRegionToSecRegionCodeMap.set(pr.code, []));
    SecRegionList.forEach((sr) => PriRegionToSecRegionCodeMap.get(sr.priRegionCode)!.push(sr.code));
    //// physical locations
    SecRegionList.forEach((sr) => SecRegionToLocationCodeMap.set(sr.code, []));
    LocationList.forEach((loc) => SecRegionToLocationCodeMap.get(loc.secRegionCode)!.push(loc.code));
    ////
    PartyList.forEach((party) => PartyToCandidateCodeMap.set(party.code, []));
    CandidateList.forEach((candidate) => PartyToCandidateCodeMap.get(candidate.partyCode)!.push(candidate.code));
    ////
    ElectionList.forEach((election) => ElectionToBallotBoxCodeMap.set(election.code, []));
    BallotBoxList.forEach((ballotbox) => ElectionToBallotBoxCodeMap.get(ballotbox.electionCode)!.push(ballotbox.code));
    //////
    const invalidKeys: string[] = [];
    invalidKeys.push(...SecRegionList.map((secRegion) => secRegion.priRegionCode).filter((priRegionCode) => !PriRegionMap.has(priRegionCode)));
    invalidKeys.push(...LocationList.map((location) => location.secRegionCode).filter((secRegionCode) => !SecRegionMap.has(secRegionCode)));
    invalidKeys.push(...CandidateList.map((candidate) => candidate.partyCode).filter((partyCode) => !PartyMap.has(partyCode)));
    invalidKeys.push(...BallotBoxList.map((ballotbox) => ballotbox.electionCode).filter((electionCode) => !ElectionMap.has(electionCode)));
    console.log(invalidKeys);
    // TODO throw error if invalidKeys exist;
};


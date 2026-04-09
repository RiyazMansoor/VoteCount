
import { RegionType, RegionInfo, IslandType, IslandInfo, Location } from "./structural.base";


export const RegionList: RegionInfo[] = [
    { code: "MC", regionType: RegionType.City, nameEn: "Maale City", nameMv: "" },
    { code: "AC", regionType: RegionType.City, nameEn: "Addu City", nameMv: ""},
];

export const IslandList: IslandInfo[] = [
    { code: "MC-V0", islandType: IslandType.Inhabited, nameEn: "Vilingili", nameMv: "", regionCode: "MC" },
    { code: "MC-M0", islandType: IslandType.Inhabited, nameEn: "Maale", nameMv: "", regionCode: "MC" },
    { code: "MC-H0", islandType: IslandType.Inhabited, nameEn: "HulhuMaale 1", nameMv: "", regionCode: "MC" },
    { code: "MC-H1", islandType: IslandType.Inhabited, nameEn: "HulhuMaale 2", nameMv: "", regionCode: "MC" },
];

export const LocationList: Location[] = [
    { code: "MC-M0-Ahmadiyya", islandCode: "MC-M0", address: "Ahmadiyya School", coords: { long: 1, lati: 1 } },
    { code: "MC-M0-Giyasuddeen", islandCode: "MC-M0", address: "Giyasuddeen School", coords: { long: 1, lati: 1 } },
    { code: "MC-M0-Dharmavantha", islandCode: "MC-M0", address: "Dharmavantha School", coords: { long: 1, lati: 1 } },
    { code: "MC-M0-CityHall", islandCode: "MC-M0", address: "City Hall", coords: { long: 1, lati: 1 } },
];

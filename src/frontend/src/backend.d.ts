import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Location {
    latitude: number;
    name: string;
    tags: Array<string>;
    description: string;
    longitude: number;
    address: string;
}
export enum LocationType {
    compostPit = "compostPit",
    communityResourceArea = "communityResourceArea"
}
export interface backendInterface {
    addLocation(location: Location, locationType: LocationType): Promise<bigint>;
    getAllLocations(): Promise<Array<[Location, LocationType]>>;
    getLocation(id: bigint): Promise<[Location, LocationType]>;
    getLocationsByType(locationType: LocationType): Promise<Array<Location>>;
    initializeSeedData(): Promise<void>;
}

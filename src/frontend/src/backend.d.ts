import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SiteConfig {
    tagline: string;
    name: string;
}
export interface backendInterface {
    getConfig(): Promise<SiteConfig>;
    getHomePageVisits(): Promise<bigint>;
    init(name: string, tagline: string): Promise<void>;
    updateConfig(name: string, tagline: string): Promise<void>;
    visitHomepage(): Promise<void>;
}

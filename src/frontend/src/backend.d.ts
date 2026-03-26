import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Currency {
    rubies: bigint;
    diamonds: bigint;
    gold: bigint;
    stars: bigint;
    silver: bigint;
}
export interface PublicProfile {
    streak: bigint;
    username: string;
    level: bigint;
    avatarId: bigint;
    currencies: Currency;
}
export interface PurchaseResult {
    newBalance?: Currency;
    message: string;
    success: boolean;
}
export interface Profile {
    xp: bigint;
    streak: bigint;
    username: string;
    inventory: Array<bigint>;
    name: string;
    equippedItems: EquippedItems;
    level: bigint;
    avatarId: bigint;
    currencies: Currency;
    friends: Array<Principal>;
}
export interface ProgressUpdate {
    xp: bigint;
    rubies: bigint;
    diamonds: bigint;
    gold: bigint;
    stars: bigint;
    silver: bigint;
}
export interface EquippedItems {
    hat?: bigint;
    pet?: bigint;
    accessory?: bigint;
    outfit?: bigint;
    background?: bigint;
}
export interface backendInterface {
    addFriend(friendUsername: string): Promise<void>;
    createProfile(name: string, username: string, avatarId: bigint): Promise<void>;
    equipItem(slot: string, itemId: bigint): Promise<void>;
    getFriends(): Promise<Array<PublicProfile>>;
    getLeaderboard(): Promise<Array<PublicProfile>>;
    getMyProfile(): Promise<Profile | null>;
    getProfileByUsername(username: string): Promise<PublicProfile | null>;
    purchaseItem(itemId: bigint, price: Currency): Promise<PurchaseResult>;
    updateProgress(progress: ProgressUpdate): Promise<void>;
    updateStreak(increment: boolean): Promise<void>;
}

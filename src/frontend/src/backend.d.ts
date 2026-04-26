import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Player {
    username: string;
    userId: string;
    gamesCompleted: bigint;
    points: Points;
}
export interface LeaderboardEntry {
    player: Player;
    rank: bigint;
}
export type Timestamp = bigint;
export type Wishlist = Array<WishlistEntry>;
export interface WishlistEntry {
    gameId: GameId;
    addedAt: Timestamp;
}
export type Points = bigint;
export type GameId = string;
export enum GameAction {
    trial = "trial",
    purchase = "purchase"
}
export interface backendInterface {
    addToWishlist(gameId: string): Promise<void>;
    getLeaderboard(): Promise<Array<LeaderboardEntry>>;
    getWishlist(): Promise<Wishlist>;
    recordGameAction(gameId: string, action: GameAction): Promise<void>;
    removeFromWishlist(gameId: string): Promise<void>;
}

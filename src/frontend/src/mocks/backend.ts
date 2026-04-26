import type { backendInterface, GameAction } from "../backend";

export const mockBackend: backendInterface = {
  addToWishlist: async (_gameId: string): Promise<void> => undefined,

  getLeaderboard: async () => [
    {
      rank: BigInt(1),
      player: {
        userId: "user-001",
        username: "ShadowKing",
        gamesCompleted: BigInt(42),
        points: BigInt(9800),
      },
    },
    {
      rank: BigInt(2),
      player: {
        userId: "user-002",
        username: "NeonReaper",
        gamesCompleted: BigInt(38),
        points: BigInt(8500),
      },
    },
    {
      rank: BigInt(3),
      player: {
        userId: "user-003",
        username: "CrimsonWolf",
        gamesCompleted: BigInt(35),
        points: BigInt(7200),
      },
    },
    {
      rank: BigInt(4),
      player: {
        userId: "user-004",
        username: "GhostRider",
        gamesCompleted: BigInt(30),
        points: BigInt(6100),
      },
    },
    {
      rank: BigInt(5),
      player: {
        userId: "user-005",
        username: "StreetPhantom",
        gamesCompleted: BigInt(28),
        points: BigInt(5400),
      },
    },
  ],

  getWishlist: async () => [
    { gameId: "game-heist-city", addedAt: BigInt(1714000000000) },
    { gameId: "game-underground", addedAt: BigInt(1714100000000) },
    { gameId: "game-shadow-run", addedAt: BigInt(1714200000000) },
  ],

  recordGameAction: async (_gameId: string, _action: GameAction): Promise<void> => undefined,

  removeFromWishlist: async (_gameId: string): Promise<void> => undefined,
};

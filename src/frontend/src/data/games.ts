import type { Game } from "../types";

export const games: Game[] = [
  {
    id: "neon-frontiers",
    title: "Neon Frontiers",
    category: "Action",
    rating: 4.8,
    releaseYear: 2024,
    description:
      "A cyberpunk shooter set in a neon-drenched megacity. Battle through corporate enforcers, hack systems, and survive the streets of New Elysium in this high-octane action experience.",
    coverImage: "/assets/generated/game-neon-frontiers.dim_800x500.jpg",
    featured: true,
    tags: ["Cyberpunk", "FPS", "Sci-Fi", "Online"],
    developer: "Voltaic Studios",
    platform: ["PC", "Console"],
  },
  {
    id: "echo-wars",
    title: "Echo Wars",
    category: "Strategy",
    rating: 4.6,
    releaseYear: 2024,
    description:
      "Command vast fleets across star systems in this deep real-time strategy epic. Build civilizations, forge alliances, and crush your enemies in the ultimate galactic conquest.",
    coverImage: "/assets/generated/game-echo-wars.dim_800x500.jpg",
    featured: false,
    tags: ["Space", "RTS", "Sci-Fi", "4X"],
    developer: "Orbital Games",
    platform: ["PC"],
  },
  {
    id: "pixel-realm",
    title: "Pixel Realm",
    category: "Indie",
    rating: 4.5,
    releaseYear: 2023,
    description:
      "An enchanting pixel-art adventure through a hand-crafted world of mystery and wonder. Solve puzzles, befriend creatures, and uncover the secrets of a forgotten kingdom.",
    coverImage: "/assets/generated/game-pixel-realm.dim_800x500.jpg",
    featured: false,
    tags: ["Pixel Art", "Adventure", "Puzzle", "Indie"],
    developer: "Dreamforge",
    platform: ["PC", "Mobile"],
  },
  {
    id: "apex-arena",
    title: "Apex Arena",
    category: "Multiplayer",
    rating: 4.7,
    releaseYear: 2024,
    description:
      "The definitive competitive battle royale. Drop in, gear up, and outlast 99 opponents in a shrinking arena where only the sharpest reflexes survive.",
    coverImage: "/assets/generated/game-apex-arena.dim_800x500.jpg",
    featured: true,
    tags: ["Battle Royale", "Competitive", "Online", "PvP"],
    developer: "StormByte Interactive",
    platform: ["PC", "Console", "Mobile"],
  },
  {
    id: "iron-throne",
    title: "Iron Throne",
    category: "Strategy",
    rating: 4.4,
    releaseYear: 2023,
    description:
      "Medieval grand strategy at its finest. Manage your kingdom, wage wars, broker diplomatic marriages, and write your dynasty into legend across centuries of history.",
    coverImage: "/assets/generated/game-iron-throne.dim_800x500.jpg",
    featured: false,
    tags: ["Medieval", "Grand Strategy", "Diplomacy", "Turn-Based"],
    developer: "Regal Interactive",
    platform: ["PC"],
  },
  {
    id: "stellar-run",
    title: "Stellar Run",
    category: "Casual",
    rating: 4.3,
    releaseYear: 2024,
    description:
      "Race through the cosmos on a lightspeed board, dodging asteroids and collecting stardust in this addictive casual runner with gorgeous visuals and tight controls.",
    coverImage: "/assets/generated/game-stellar-run.dim_800x500.jpg",
    featured: false,
    tags: ["Runner", "Casual", "Space", "Arcade"],
    developer: "NovaSpin",
    platform: ["Mobile", "PC"],
  },
];

export function getGameById(id: string): Game | undefined {
  return games.find((g) => g.id === id);
}

export function getFeaturedGames(): Game[] {
  return games.filter((g) => g.featured);
}

export function getGamesByCategory(category: Game["category"]): Game[] {
  return games.filter((g) => g.category === category);
}

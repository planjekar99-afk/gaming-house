export interface Game {
  id: string;
  title: string;
  category: "Action" | "Strategy" | "Casual" | "Multiplayer" | "Indie" | "RPG";
  rating: number;
  releaseYear: number;
  description: string;
  coverImage: string;
  featured: boolean;
  tags: string[];
  developer: string;
  platform: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  coverImage: string;
  category: "Update" | "Review" | "Tournament" | "Industry" | "Community";
  readTimeMinutes: number;
  tags: string[];
}

export interface SearchResult {
  type: "game" | "news";
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}

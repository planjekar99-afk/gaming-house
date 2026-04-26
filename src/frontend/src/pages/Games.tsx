import { Badge } from "@/components/ui/badge";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Heart, Play, Star } from "lucide-react";
import { games } from "../data/games";
import {
  useAddToWishlist,
  useRemoveFromWishlist,
  useWishlist,
} from "../hooks/useQueries";
import type { Game } from "../types";

const ALL_CATEGORIES: Array<Game["category"] | "All"> = [
  "All",
  "Action",
  "Strategy",
  "Multiplayer",
  "RPG",
  "Indie",
  "Casual",
];

const categoryColors: Record<string, string> = {
  Action: "text-accent border-accent/40",
  Strategy: "text-primary border-primary/40",
  Casual: "text-primary border-primary/40",
  Multiplayer: "text-accent border-accent/40",
  Indie: "text-foreground border-border",
  RPG: "text-accent border-accent/40",
};

export function GamesPage() {
  const { category } = useSearch({ from: "/games" });
  const activeCategory = (category ?? "All") as Game["category"] | "All";
  const navigate = useNavigate({ from: "/games" });

  const { loginStatus } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";

  const { data: wishlist } = useWishlist();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();

  const wishlistIds = new Set((wishlist ?? []).map((w) => w.gameId));

  function setActiveCategory(cat: Game["category"] | "All") {
    navigate({
      search: (prev) => ({
        ...prev,
        category: cat === "All" ? undefined : cat,
      }),
    });
  }

  function toggleWishlist(e: React.MouseEvent, gameId: string) {
    e.preventDefault();
    e.stopPropagation();
    if (wishlistIds.has(gameId)) {
      removeFromWishlist.mutate(gameId);
    } else {
      addToWishlist.mutate(gameId);
    }
  }

  const filtered =
    activeCategory === "All"
      ? games
      : games.filter((g) => g.category === activeCategory);

  return (
    <div data-ocid="games.page" className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-card border-b border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-foreground">
            Game <span className="text-primary">Directory</span>
          </h1>
          <p className="text-muted-foreground font-body mt-3 max-w-xl">
            Browse our full library. Every game includes a free trial — buy only
            what you love.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div
        data-ocid="games.category_tabs"
        className="bg-card border-b border-border sticky top-16 z-30 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto flex gap-0 overflow-x-auto">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              data-ocid={`games.category_tab.${cat.toLowerCase()}`}
              onClick={() => setActiveCategory(cat as Game["category"] | "All")}
              className={[
                "flex-shrink-0 px-5 py-4 text-xs font-display font-bold uppercase tracking-widest border-b-2 transition-smooth",
                activeCategory === cat
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filtered.length === 0 ? (
          <div data-ocid="games.empty_state" className="text-center py-24">
            <p className="text-muted-foreground font-body text-lg">
              No games in this category yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-4 text-primary font-display font-semibold text-sm uppercase tracking-wider hover:text-accent transition-colors"
            >
              View All Games
            </button>
          </div>
        ) : (
          <div
            data-ocid="games.grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((game, i) => (
              <Link
                key={game.id}
                to="/games/$id"
                params={{ id: game.id }}
                data-ocid={`games.game_card.${i + 1}`}
                className="group gaming-card overflow-hidden hover:border-primary/60 transition-smooth block"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={game.coverImage}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-4">
                    <span className="gaming-button text-xs">Free Trial</span>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span
                      className={`text-xs font-display font-bold uppercase tracking-wider border px-2 py-0.5 bg-background/80 backdrop-blur-sm ${categoryColors[game.category] ?? "text-foreground border-border"}`}
                    >
                      {game.category}
                    </span>
                  </div>
                  {game.featured && (
                    <div className="absolute top-2 right-2">
                      <Badge
                        variant="outline"
                        className="text-xs font-display uppercase tracking-wider border-accent/50 text-accent bg-background/80 backdrop-blur-sm"
                      >
                        Featured
                      </Badge>
                    </div>
                  )}
                  {/* Wishlist toggle — only when authenticated */}
                  {isLoggedIn && (
                    <button
                      type="button"
                      data-ocid={`games.wishlist_toggle.${i + 1}`}
                      aria-label={
                        wishlistIds.has(game.id)
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      onClick={(e) => toggleWishlist(e, game.id)}
                      className={[
                        "absolute bottom-2 right-2 p-1.5 rounded-full bg-background/80 backdrop-blur-sm border transition-smooth",
                        wishlistIds.has(game.id)
                          ? "border-accent/60 text-accent"
                          : "border-border/60 text-muted-foreground hover:text-accent hover:border-accent/60",
                      ].join(" ")}
                    >
                      <Heart
                        size={13}
                        className={
                          wishlistIds.has(game.id) ? "fill-accent" : ""
                        }
                      />
                    </button>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-base uppercase tracking-wide text-foreground group-hover:text-primary transition-colors duration-200 truncate">
                    {game.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body mt-1 mb-3 line-clamp-2">
                    {game.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-body">
                      <Star size={12} className="text-accent fill-accent" />
                      <span>{game.rating}</span>
                      <span className="text-border">·</span>
                      <span>{game.developer}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-primary">
                      <Play size={10} fill="currentColor" />
                      <span className="font-display font-semibold uppercase tracking-wider">
                        Trial
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

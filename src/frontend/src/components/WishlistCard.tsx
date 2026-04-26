import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Heart, Star, Trash2 } from "lucide-react";
import type { Game } from "../types";

interface WishlistCardProps {
  game: Game;
  onRemove: (gameId: string) => void;
  isRemoving?: boolean;
  index: number;
}

export function WishlistCard({
  game,
  onRemove,
  isRemoving = false,
  index,
}: WishlistCardProps) {
  return (
    <div
      data-ocid={`profile.wishlist_item.${index}`}
      className="gaming-card group flex items-stretch gap-0 overflow-hidden hover:border-primary/50 transition-smooth"
    >
      {/* Cover image */}
      <Link
        to="/games/$id"
        params={{ id: game.id }}
        className="flex-shrink-0 w-24 sm:w-32 relative overflow-hidden"
        data-ocid={`profile.wishlist_game_link.${index}`}
      >
        <img
          src={game.coverImage}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        {/* Neon overlay on hover */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-smooth" />
      </Link>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col justify-between p-3 sm:p-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            to="/games/$id"
            params={{ id: game.id }}
            className="flex-1 min-w-0"
          >
            <h3 className="font-display font-bold text-sm sm:text-base uppercase tracking-wide text-foreground group-hover:text-primary transition-colors truncate leading-tight">
              {game.title}
            </h3>
            <p className="text-xs text-muted-foreground font-body mt-1 line-clamp-2 leading-relaxed">
              {game.description}
            </p>
          </Link>

          {/* Remove button */}
          <Button
            variant="ghost"
            size="icon"
            data-ocid={`profile.wishlist_remove_button.${index}`}
            onClick={(e) => {
              e.preventDefault();
              onRemove(game.id);
            }}
            disabled={isRemoving}
            aria-label={`Remove ${game.title} from wishlist`}
            className="flex-shrink-0 w-8 h-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
          >
            {isRemoving ? (
              <Heart size={15} className="animate-pulse text-accent" />
            ) : (
              <Trash2 size={15} />
            )}
          </Button>
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant="outline"
            className="text-xs font-display uppercase border-primary/40 text-primary py-0 px-2"
          >
            {game.category}
          </Badge>
          <span className="flex items-center gap-1 text-xs font-mono text-accent">
            <Star size={11} className="fill-accent stroke-accent" />
            {game.rating.toFixed(1)}
          </span>
          <span className="text-xs text-muted-foreground font-body">
            {game.developer}
          </span>
        </div>
      </div>
    </div>
  );
}

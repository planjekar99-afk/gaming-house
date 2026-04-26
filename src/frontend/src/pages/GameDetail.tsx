import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { getRouteApi } from "@tanstack/react-router";
import { ArrowLeft, Heart, Play, ShoppingCart, Star, Tag } from "lucide-react";
import { toast } from "sonner";
import { GameAction } from "../backend";
import { games, getGameById } from "../data/games";
import {
  useAddToWishlist,
  useRecordGameAction,
  useRemoveFromWishlist,
  useWishlist,
} from "../hooks/useQueries";

const routeApi = getRouteApi("/games/$id");

export function GameDetailPage() {
  const { id } = routeApi.useParams();
  const game = getGameById(id);

  const { loginStatus } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";

  const { data: wishlist } = useWishlist();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const recordGameAction = useRecordGameAction();

  const wishlistIds = new Set((wishlist ?? []).map((w) => w.gameId));
  const inWishlist = game ? wishlistIds.has(game.id) : false;

  function handleToggleWishlist() {
    if (!game) return;
    if (inWishlist) {
      removeFromWishlist.mutate(game.id, {
        onSuccess: () => toast.success("Removed from wishlist"),
      });
    } else {
      addToWishlist.mutate(game.id, {
        onSuccess: () => toast.success("Added to wishlist"),
      });
    }
  }

  function handleTrial() {
    if (!game) return;
    recordGameAction.mutate(
      { gameId: game.id, action: GameAction.trial },
      {
        onSuccess: () => toast.success("Free trial started! Enjoy the game."),
        onError: () => toast.error("Could not start trial. Please try again."),
      },
    );
  }

  function handlePurchase() {
    if (!game) return;
    recordGameAction.mutate(
      { gameId: game.id, action: GameAction.purchase },
      {
        onSuccess: () =>
          toast.success("Purchase recorded! Full version unlocked."),
        onError: () => toast.error("Purchase failed. Please try again."),
      },
    );
  }

  if (!game) {
    return (
      <div
        data-ocid="game_detail.not_found"
        className="min-h-screen bg-background flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="font-display font-bold text-3xl uppercase text-foreground mb-4">
            Game Not Found
          </h2>
          <Link to="/games" data-ocid="game_detail.back_link">
            <Button
              variant="outline"
              className="font-display uppercase tracking-wider"
            >
              <ArrowLeft size={14} className="mr-2" />
              Back to Games
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedGames = games
    .filter((g) => g.id !== game.id && g.category === game.category)
    .slice(0, 3);

  return (
    <div data-ocid="game_detail.page" className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
        <img
          src={game.coverImage}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 lg:px-12 pb-8">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/games"
              data-ocid="game_detail.back_link"
              className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors duration-200 mb-4"
            >
              <ArrowLeft size={12} />
              Back to Games
            </Link>
            <div className="flex flex-wrap items-start gap-3 mb-3">
              <Badge
                variant="outline"
                className="font-display uppercase tracking-wider border-primary/50 text-primary"
              >
                {game.category}
              </Badge>
              {game.featured && (
                <Badge
                  variant="outline"
                  className="font-display uppercase tracking-wider border-accent/50 text-accent"
                >
                  Featured
                </Badge>
              )}
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-foreground">
              {game.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground mb-3">
                About
              </h2>
              <p className="font-body text-foreground leading-relaxed text-base">
                {game.description}
              </p>
            </div>

            <div>
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground mb-3">
                Tags
              </h2>
              <div
                className="flex flex-wrap gap-2"
                data-ocid="game_detail.tags"
              >
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-display font-semibold uppercase tracking-wider border border-border px-3 py-1 text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {relatedGames.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4">
                  More {game.category} Games
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedGames.map((related, i) => (
                    <Link
                      key={related.id}
                      to="/games/$id"
                      params={{ id: related.id }}
                      data-ocid={`game_detail.related_game.${i + 1}`}
                      className="group gaming-card overflow-hidden hover:border-primary/60 transition-smooth"
                    >
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={related.coverImage}
                          alt={related.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                        />
                      </div>
                      <div className="p-3">
                        <p className="font-display font-bold text-xs uppercase tracking-wide text-foreground group-hover:text-primary transition-colors truncate">
                          {related.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rating & Meta */}
            <div
              data-ocid="game_detail.meta_card"
              className="gaming-card p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <Star size={18} className="text-accent fill-accent" />
                  <span className="font-display font-bold text-2xl text-foreground">
                    {game.rating}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground font-body">
                  / 5.0
                </span>
              </div>
              <div className="space-y-2 text-sm font-body text-muted-foreground">
                <div className="flex justify-between">
                  <span>Developer</span>
                  <span className="text-foreground font-semibold">
                    {game.developer}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Release</span>
                  <span className="text-foreground font-semibold">
                    {game.releaseYear}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Platform</span>
                  <span className="text-foreground font-semibold">
                    {game.platform.join(", ")}
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div
              data-ocid="game_detail.cta_panel"
              className="gaming-card p-6 space-y-3"
            >
              <Button
                data-ocid="game_detail.trial_button"
                onClick={handleTrial}
                disabled={recordGameAction.isPending}
                className="w-full gaming-button bg-accent text-accent-foreground hover:bg-accent/90 border-accent h-11 flex items-center gap-2"
              >
                <Play size={14} fill="currentColor" />
                {recordGameAction.isPending ? "Loading…" : "Start Free Trial"}
              </Button>
              <Button
                data-ocid="game_detail.buy_button"
                variant="outline"
                onClick={handlePurchase}
                disabled={recordGameAction.isPending}
                className="w-full font-display font-bold uppercase tracking-widest text-xs border-primary text-primary hover:bg-primary/5 h-11 flex items-center gap-2"
              >
                <ShoppingCart size={14} />
                Buy Full Version
              </Button>
              {/* Wishlist save button — only when authenticated */}
              {isLoggedIn && (
                <Button
                  data-ocid="game_detail.wishlist_button"
                  variant="outline"
                  onClick={handleToggleWishlist}
                  disabled={
                    addToWishlist.isPending || removeFromWishlist.isPending
                  }
                  className={[
                    "w-full font-display font-bold uppercase tracking-widest text-xs h-11 flex items-center gap-2 transition-smooth",
                    inWishlist
                      ? "border-accent/60 text-accent hover:bg-accent/5"
                      : "border-border text-muted-foreground hover:text-accent hover:border-accent/60",
                  ].join(" ")}
                >
                  <Heart
                    size={14}
                    className={inWishlist ? "fill-accent" : ""}
                  />
                  {inWishlist ? "Saved to Wishlist" : "Save to Wishlist"}
                </Button>
              )}
              <p className="text-center text-xs text-muted-foreground font-body flex items-center justify-center gap-1">
                <Tag size={10} />
                Free trial — no credit card required
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

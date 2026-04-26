import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { Bookmark, LogIn, LogOut, Shield, Trophy, User } from "lucide-react";
import { WishlistCard } from "../components/WishlistCard";
import { games } from "../data/games";
import {
  useLeaderboard,
  useRemoveFromWishlist,
  useWishlist,
} from "../hooks/useQueries";

function RankBadge({ rank }: { rank: number }) {
  const colors =
    rank === 1
      ? "border-yellow-500/60 text-yellow-400 bg-yellow-500/10"
      : rank === 2
        ? "border-slate-400/60 text-slate-300 bg-slate-400/10"
        : rank === 3
          ? "border-orange-500/60 text-orange-400 bg-orange-500/10"
          : "border-primary/40 text-primary bg-primary/10";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm border font-display font-bold text-xs uppercase tracking-wider ${colors}`}
    >
      <Trophy size={11} />#{rank}
    </span>
  );
}

function PlayerStats({
  principal,
  isLoading,
}: {
  principal: string;
  isLoading: boolean;
}) {
  const { data: leaderboard } = useLeaderboard();

  const myEntry = leaderboard?.find(
    (entry) => entry.player.userId === principal,
  );

  if (isLoading || !leaderboard) {
    return (
      <div className="space-y-2 pt-4 border-t border-border">
        <Skeleton className="h-4 w-24 mx-auto bg-muted/30" />
        <Skeleton className="h-6 w-16 mx-auto bg-muted/30" />
      </div>
    );
  }

  if (!myEntry) {
    return (
      <div className="pt-4 border-t border-border text-center space-y-1">
        <p className="text-xs font-display uppercase tracking-widest text-muted-foreground">
          No Ranking Yet
        </p>
        <p className="text-xs text-muted-foreground/60 font-body">
          Play a game to earn points
        </p>
      </div>
    );
  }

  return (
    <div
      data-ocid="profile.stats_panel"
      className="pt-4 border-t border-border space-y-3"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-display uppercase tracking-widest text-muted-foreground">
          Rank
        </span>
        <RankBadge rank={Number(myEntry.rank)} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-display uppercase tracking-widest text-muted-foreground">
          Points
        </span>
        <span className="font-mono text-sm font-bold text-accent">
          {Number(myEntry.player.points).toLocaleString()}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs font-display uppercase tracking-widest text-muted-foreground">
          Completed
        </span>
        <Badge
          variant="outline"
          className="font-mono text-xs border-primary/30 text-primary py-0"
        >
          {Number(myEntry.player.gamesCompleted)} games
        </Badge>
      </div>
    </div>
  );
}

function WishlistSection({ principal }: { principal: string }) {
  const { data: wishlist, isLoading } = useWishlist();
  const removeFromWishlist = useRemoveFromWishlist();

  if (isLoading) {
    return (
      <div data-ocid="profile.wishlist_loading" className="space-y-3">
        {[1, 2, 3].map((k) => (
          <Skeleton key={k} className="h-24 w-full rounded-sm bg-muted/30" />
        ))}
      </div>
    );
  }

  if (!principal) return null;

  if (!wishlist || wishlist.length === 0) {
    return (
      <div
        data-ocid="profile.wishlist_empty_state"
        className="text-center py-14 border border-dashed border-border rounded-sm space-y-3"
      >
        <Bookmark size={40} className="mx-auto text-muted-foreground/20" />
        <div>
          <p className="font-display font-bold text-sm uppercase tracking-wide text-foreground">
            Wishlist is Empty
          </p>
          <p className="text-xs text-muted-foreground font-body mt-1">
            Browse games and save ones you want to play later.
          </p>
        </div>
        <Link to="/games" data-ocid="profile.browse_games_link">
          <Button
            variant="outline"
            size="sm"
            className="font-display uppercase tracking-wider text-xs border-primary/50 text-primary hover:bg-primary/5 mt-1"
          >
            Browse Games
          </Button>
        </Link>
      </div>
    );
  }

  const wishlistGames = wishlist
    .map((entry) => ({
      game: games.find((g) => g.id === entry.gameId),
      gameId: entry.gameId,
    }))
    .filter((item): item is { game: (typeof games)[0]; gameId: string } =>
      Boolean(item.game),
    );

  return (
    <div data-ocid="profile.wishlist_list" className="space-y-3">
      {wishlistGames.map(({ game }, i) => (
        <WishlistCard
          key={game.id}
          game={game}
          index={i + 1}
          onRemove={(gameId) => removeFromWishlist.mutate(gameId)}
          isRemoving={
            removeFromWishlist.isPending &&
            removeFromWishlist.variables === game.id
          }
        />
      ))}
    </div>
  );
}

export function ProfilePage() {
  const { loginStatus, identity, login, clear } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success" && !!identity;
  const principal = isLoggedIn ? identity.getPrincipal().toText() : "";
  const truncatedPrincipal = principal
    ? `${principal.slice(0, 8)}…${principal.slice(-6)}`
    : "";
  const initial = principal ? principal[0].toUpperCase() : "?";

  // Unauthenticated state
  if (!isLoggedIn) {
    return (
      <div data-ocid="profile.page" className="min-h-screen bg-background">
        <div className="bg-card border-b border-border py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-foreground">
              My <span className="text-primary">Profile</span>
            </h1>
          </div>
        </div>
        <div className="max-w-md mx-auto px-4 py-24 text-center space-y-5">
          <div className="w-20 h-20 rounded-sm bg-muted/40 border-2 border-dashed border-border flex items-center justify-center mx-auto">
            <User size={36} className="text-muted-foreground/30" />
          </div>
          <div>
            <p className="font-display font-bold text-xl uppercase tracking-wide text-foreground">
              You're Not Logged In
            </p>
            <p className="text-muted-foreground font-body text-sm mt-2 leading-relaxed">
              Login with Internet Identity to access your profile, manage your
              wishlist, and track your leaderboard ranking.
            </p>
          </div>
          <button
            type="button"
            data-ocid="profile.login_button"
            onClick={login}
            className="inline-flex items-center gap-2 gaming-button text-sm"
          >
            <LogIn size={14} />
            Login with Internet Identity
          </button>
          <p className="text-xs text-muted-foreground/50 font-body flex items-center justify-center gap-1.5">
            <Shield size={11} />
            Secured by Internet Identity — no passwords required
          </p>
        </div>
      </div>
    );
  }

  return (
    <div data-ocid="profile.page" className="min-h-screen bg-background">
      {/* Page header */}
      <div className="bg-card border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs font-display uppercase tracking-widest text-muted-foreground mb-1">
              Authenticated
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-foreground">
              My <span className="text-primary">Profile</span>
            </h1>
          </div>
          <span className="font-mono text-xs text-muted-foreground/60 bg-muted/40 border border-border px-3 py-1.5 rounded-sm">
            {truncatedPrincipal}
          </span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Identity + Stats sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div
              data-ocid="profile.identity_card"
              className="gaming-card p-6 space-y-5"
            >
              {/* Avatar */}
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-16 h-16 rounded-sm bg-primary/10 border-2 border-primary/40 flex items-center justify-center font-display font-bold text-3xl text-primary"
                  style={{ boxShadow: "0 0 18px oklch(0.54 0.22 263 / 0.25)" }}
                >
                  {initial}
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-sm uppercase tracking-widest text-foreground">
                    Internet Identity
                  </p>
                  <p
                    className="font-mono text-xs text-muted-foreground mt-0.5 break-all"
                    title={principal}
                  >
                    {truncatedPrincipal}
                  </p>
                </div>
              </div>

              {/* Player stats */}
              <PlayerStats principal={principal} isLoading={false} />

              {/* Actions */}
              <div className="pt-2 border-t border-border space-y-2">
                <Link
                  to="/leaderboard"
                  data-ocid="profile.leaderboard_link"
                  className="flex items-center justify-center gap-2 text-xs font-display font-semibold uppercase tracking-wider text-primary hover:text-accent transition-colors duration-200 py-2"
                >
                  <Trophy size={13} />
                  Full Leaderboard
                </Link>
                <button
                  type="button"
                  data-ocid="profile.logout_button"
                  onClick={clear}
                  className="w-full flex items-center justify-center gap-2 text-xs font-display font-semibold uppercase tracking-wider text-muted-foreground hover:text-destructive transition-colors duration-200 py-2 border border-border rounded-sm hover:border-destructive/40"
                >
                  <LogOut size={13} />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Wishlist panel */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <Bookmark size={15} className="text-accent" />
              <h2 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground">
                Wishlist
              </h2>
            </div>
            <WishlistSection principal={principal} />
          </div>
        </div>
      </div>
    </div>
  );
}

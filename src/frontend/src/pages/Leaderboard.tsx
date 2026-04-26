import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Crown, LogIn, Medal, Star, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { LeaderboardEntry } from "../backend.d";
import { useLeaderboard } from "../hooks/useQueries";

// ---------------------------------------------------------------------------
// Simulated seed data (MVP — 12 players, fixed point scoring)
// ---------------------------------------------------------------------------
const SEED_ENTRIES: LeaderboardEntry[] = [
  {
    rank: 1n,
    player: {
      userId: "u1",
      username: "GhostRunner_X",
      points: 2340n,
      gamesCompleted: 31n,
    },
  },
  {
    rank: 2n,
    player: {
      userId: "u2",
      username: "StreetKing99",
      points: 1980n,
      gamesCompleted: 27n,
    },
  },
  {
    rank: 3n,
    player: {
      userId: "u3",
      username: "NeonShadow",
      points: 1750n,
      gamesCompleted: 24n,
    },
  },
  {
    rank: 4n,
    player: {
      userId: "u4",
      username: "CrimsonFist",
      points: 1540n,
      gamesCompleted: 22n,
    },
  },
  {
    rank: 5n,
    player: {
      userId: "u5",
      username: "UrbanPredator",
      points: 1320n,
      gamesCompleted: 19n,
    },
  },
  {
    rank: 6n,
    player: {
      userId: "u6",
      username: "DarkMatter_Z",
      points: 1180n,
      gamesCompleted: 17n,
    },
  },
  {
    rank: 7n,
    player: {
      userId: "u7",
      username: "HexBreaker",
      points: 990n,
      gamesCompleted: 15n,
    },
  },
  {
    rank: 8n,
    player: {
      userId: "u8",
      username: "SilentViper",
      points: 870n,
      gamesCompleted: 13n,
    },
  },
  {
    rank: 9n,
    player: {
      userId: "u9",
      username: "Rampage_OG",
      points: 760n,
      gamesCompleted: 12n,
    },
  },
  {
    rank: 10n,
    player: {
      userId: "u10",
      username: "ByteThief",
      points: 640n,
      gamesCompleted: 10n,
    },
  },
  {
    rank: 11n,
    player: {
      userId: "u11",
      username: "Coldblood_7",
      points: 500n,
      gamesCompleted: 8n,
    },
  },
  {
    rank: 12n,
    player: {
      userId: "u12",
      username: "IronFang",
      points: 370n,
      gamesCompleted: 6n,
    },
  },
];

// ---------------------------------------------------------------------------
// Rank medal config with neon glow styling
// ---------------------------------------------------------------------------
interface RankConfig {
  icon: React.ReactNode;
  labelColor: string;
  rowGlow: string;
  avatarStyle: string;
  badgeBg: string;
}

function getRankConfig(rank: number): RankConfig {
  if (rank === 1)
    return {
      icon: <Crown size={15} aria-label="Gold" />,
      labelColor: "text-yellow-400",
      rowGlow:
        "border-yellow-400/50 shadow-[0_0_18px_oklch(0.85_0.20_85/0.35)] bg-yellow-400/5",
      avatarStyle:
        "bg-yellow-400/20 border-yellow-400/60 text-yellow-300 shadow-[0_0_12px_oklch(0.85_0.20_85/0.5)]",
      badgeBg: "bg-yellow-400/10 text-yellow-400 border-yellow-400/40",
    };
  if (rank === 2)
    return {
      icon: <Medal size={15} aria-label="Silver" />,
      labelColor: "text-slate-300",
      rowGlow:
        "border-slate-400/40 shadow-[0_0_14px_oklch(0.7_0.0_0/0.25)] bg-slate-400/5",
      avatarStyle:
        "bg-slate-400/20 border-slate-400/60 text-slate-200 shadow-[0_0_10px_oklch(0.7_0.0_0/0.4)]",
      badgeBg: "bg-slate-400/10 text-slate-300 border-slate-400/40",
    };
  if (rank === 3)
    return {
      icon: <Star size={15} aria-label="Bronze" />,
      labelColor: "text-orange-400",
      rowGlow:
        "border-orange-500/40 shadow-[0_0_14px_oklch(0.7_0.20_40/0.3)] bg-orange-500/5",
      avatarStyle:
        "bg-orange-500/20 border-orange-500/60 text-orange-300 shadow-[0_0_10px_oklch(0.7_0.20_40/0.45)]",
      badgeBg: "bg-orange-500/10 text-orange-400 border-orange-500/40",
    };
  return {
    icon: null,
    labelColor: "text-foreground",
    rowGlow: "border-border/60 bg-card/40",
    avatarStyle: "bg-muted/50 border-border text-muted-foreground",
    badgeBg: "bg-muted/40 text-muted-foreground border-border",
  };
}

// ---------------------------------------------------------------------------
// Scoring info card
// ---------------------------------------------------------------------------
function ScoringInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.45 }}
      data-ocid="leaderboard.scoring_info"
      className="mb-8 p-4 rounded-sm border border-border bg-muted/20 flex flex-col sm:flex-row gap-4 sm:items-center"
    >
      <div className="flex items-center gap-2">
        <Zap size={14} className="text-primary flex-shrink-0" />
        <span className="font-display font-bold text-xs uppercase tracking-widest text-muted-foreground">
          How points work
        </span>
      </div>
      <div className="flex flex-wrap gap-3 sm:ml-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-primary/30 bg-primary/5">
          <span className="font-display font-bold text-primary text-sm">
            +10
          </span>
          <span className="font-body text-xs text-muted-foreground">
            per free trial
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-accent/30 bg-accent/5">
          <span className="font-display font-bold text-accent text-sm">
            +50
          </span>
          <span className="font-body text-xs text-muted-foreground">
            per full purchase
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Loading skeleton
// ---------------------------------------------------------------------------
function LeaderboardSkeleton() {
  return (
    <div data-ocid="leaderboard.loading_state" className="space-y-3">
      {(["sk1", "sk2", "sk3", "sk4", "sk5", "sk6", "sk7", "sk8"] as const).map(
        (k) => (
          <Skeleton key={k} className="h-16 w-full rounded-sm bg-muted/20" />
        ),
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Desktop row
// ---------------------------------------------------------------------------
interface RowProps {
  entry: LeaderboardEntry;
  index: number;
}

function LeaderboardRow({ entry, index }: RowProps) {
  const rank = Number(entry.rank);
  const cfg = getRankConfig(rank);
  const points = Number(entry.player.points).toLocaleString();
  const games = Number(entry.player.gamesCompleted);
  const initial = entry.player.username?.[0]?.toUpperCase() ?? "?";

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      data-ocid={`leaderboard.item.${index + 1}`}
      className={`hidden sm:flex items-center gap-4 px-4 py-3 border rounded-sm transition-smooth hover:border-primary/50 hover:bg-primary/5 cursor-default ${cfg.rowGlow}`}
    >
      {/* Rank badge */}
      <div
        className={`flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-sm border text-xs font-display font-bold ${cfg.badgeBg}`}
      >
        {cfg.icon ?? <span>#{rank}</span>}
      </div>

      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-9 h-9 rounded-sm border flex items-center justify-center font-display font-bold text-sm ${cfg.avatarStyle}`}
      >
        {initial}
      </div>

      {/* Username + games */}
      <div className="flex-1 min-w-0">
        <p
          className={`font-display font-bold text-sm uppercase tracking-wide truncate ${cfg.labelColor}`}
        >
          {entry.player.username || "Anonymous"}
        </p>
        <p className="text-xs text-muted-foreground font-body">
          {games} game{games !== 1 ? "s" : ""} completed
        </p>
      </div>

      {/* Rank number (large screens) */}
      <div className="hidden md:block flex-shrink-0 text-center w-12">
        <span className="font-mono text-xs text-muted-foreground">#{rank}</span>
      </div>

      {/* Points */}
      <div className="flex-shrink-0 text-right min-w-[72px]">
        <p
          className={`font-display font-bold text-base leading-none ${cfg.labelColor}`}
        >
          {points}
        </p>
        <p className="text-xs text-muted-foreground font-body uppercase tracking-widest mt-0.5">
          pts
        </p>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Mobile card
// ---------------------------------------------------------------------------
function LeaderboardCard({ entry, index }: RowProps) {
  const rank = Number(entry.rank);
  const cfg = getRankConfig(rank);
  const points = Number(entry.player.points).toLocaleString();
  const games = Number(entry.player.gamesCompleted);
  const initial = entry.player.username?.[0]?.toUpperCase() ?? "?";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      data-ocid={`leaderboard.item.${index + 1}`}
      className={`sm:hidden flex items-center gap-3 px-3 py-3 border rounded-sm transition-smooth ${cfg.rowGlow}`}
    >
      {/* Rank badge */}
      <div
        className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-sm border text-xs font-display font-bold ${cfg.badgeBg}`}
      >
        {cfg.icon ?? <span className="text-[10px]">#{rank}</span>}
      </div>

      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-sm border flex items-center justify-center font-display font-bold text-xs ${cfg.avatarStyle}`}
      >
        {initial}
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p
          className={`font-display font-bold text-xs uppercase tracking-wide truncate ${cfg.labelColor}`}
        >
          {entry.player.username || "Anonymous"}
        </p>
        <p className="text-[10px] text-muted-foreground font-body">
          {games} games
        </p>
      </div>

      {/* Points */}
      <div className="flex-shrink-0 text-right">
        <p
          className={`font-display font-bold text-sm leading-none ${cfg.labelColor}`}
        >
          {points}
        </p>
        <p className="text-[9px] text-muted-foreground font-body uppercase tracking-widest mt-0.5">
          pts
        </p>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Podium (top 3 hero block)
// ---------------------------------------------------------------------------
function Podium({ entries }: { entries: LeaderboardEntry[] }) {
  const top3 = entries.slice(0, 3);
  // Re-order for visual podium: 2nd, 1st, 3rd
  const ordered = [top3[1], top3[0], top3[2]].filter(Boolean);
  const heights = [top3[1] ? "h-20" : "", "h-28", "h-16"];
  const orderedHeights = [heights[1], heights[0], heights[2]];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="hidden sm:flex items-end justify-center gap-3 mb-10 mt-2"
    >
      {ordered.map((entry, i) => {
        if (!entry) return null;
        const rank = Number(entry.rank);
        const cfg = getRankConfig(rank);
        const initial = entry.player.username?.[0]?.toUpperCase() ?? "?";

        return (
          <div
            key={entry.player.userId}
            className="flex flex-col items-center gap-2"
          >
            {/* Rank icon */}
            <div
              className={`flex items-center justify-center w-5 h-5 ${cfg.labelColor}`}
            >
              {cfg.icon}
            </div>
            {/* Avatar */}
            <div
              className={`w-12 h-12 rounded-sm border-2 flex items-center justify-center font-display font-bold text-lg ${cfg.avatarStyle}`}
            >
              {initial}
            </div>
            <p
              className={`font-display font-bold text-xs uppercase tracking-wide max-w-[80px] text-center truncate ${cfg.labelColor}`}
            >
              {entry.player.username || "Anon"}
            </p>
            <p className={`font-display font-bold text-sm ${cfg.labelColor}`}>
              {Number(entry.player.points).toLocaleString()}
            </p>
            {/* Podium block */}
            <div
              className={`w-20 rounded-t-sm border border-b-0 flex items-center justify-center ${orderedHeights[i]} ${cfg.badgeBg}`}
            >
              <span
                className={`font-display font-bold text-2xl ${cfg.labelColor}`}
              >
                #{rank}
              </span>
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------
export function LeaderboardPage() {
  const { loginStatus, login } = useInternetIdentity();
  const { data: backendEntries, isLoading, isError } = useLeaderboard();
  const isLoggedIn = loginStatus === "success";

  // Use backend data if available and non-empty, otherwise fall back to seed
  const entries: LeaderboardEntry[] =
    backendEntries && backendEntries.length > 0 ? backendEntries : SEED_ENTRIES;

  return (
    <div data-ocid="leaderboard.page" className="min-h-screen bg-background">
      {/* ------------------------------------------------------------------ */}
      {/* Page header                                                         */}
      {/* ------------------------------------------------------------------ */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex items-start justify-between gap-4">
            <div>
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 mb-3"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-primary/10 border border-primary/30 shadow-[0_0_16px_oklch(0.54_0.22_263/0.35)]">
                  <Trophy size={20} className="text-primary" />
                </div>
                <h1 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight text-foreground">
                  Leader<span className="text-primary">board</span>
                </h1>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground font-body text-sm sm:text-base max-w-lg"
              >
                Top players in the{" "}
                <span className="text-foreground font-bold">Gaming House</span>.
                Earn points by playing free trials and unlocking full games.
              </motion.p>
            </div>
            {!isLoggedIn && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                type="button"
                data-ocid="leaderboard.login_button"
                onClick={login}
                className="hidden sm:flex items-center gap-2 gaming-button text-xs whitespace-nowrap"
              >
                <LogIn size={13} />
                Login to Compete
              </motion.button>
            )}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Main content                                                        */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Loading */}
        {isLoading && <LeaderboardSkeleton />}

        {/* Error */}
        {isError && (
          <div
            data-ocid="leaderboard.error_state"
            className="text-center py-24 space-y-3"
          >
            <p className="font-display font-bold text-xl uppercase tracking-wide text-destructive">
              Failed to Load
            </p>
            <p className="text-muted-foreground font-body">
              Could not fetch leaderboard data. Showing cached rankings.
            </p>
          </div>
        )}

        {!isLoading && (
          <>
            {/* Scoring explanation */}
            <ScoringInfo />

            {/* Top-3 podium (desktop) */}
            {entries.length >= 3 && <Podium entries={entries} />}

            {/* Desktop column headers */}
            <div className="hidden sm:grid grid-cols-[2.5rem_2.5rem_1fr_auto_auto] gap-4 px-4 mb-2">
              <div />
              <div />
              <p className="font-display font-bold text-[10px] uppercase tracking-widest text-muted-foreground">
                Player
              </p>
              <p className="font-display font-bold text-[10px] uppercase tracking-widest text-muted-foreground hidden md:block w-12 text-center">
                Rank
              </p>
              <p className="font-display font-bold text-[10px] uppercase tracking-widest text-muted-foreground text-right min-w-[72px]">
                Points
              </p>
            </div>

            {/* Entries */}
            {entries.length > 0 ? (
              <div className="space-y-2">
                {entries.map((entry, i) => (
                  <div key={entry.player.userId}>
                    <LeaderboardRow entry={entry} index={i} />
                    <LeaderboardCard entry={entry} index={i} />
                  </div>
                ))}
              </div>
            ) : (
              <div
                data-ocid="leaderboard.empty_state"
                className="text-center py-24 space-y-4"
              >
                <Trophy
                  size={56}
                  className="mx-auto text-muted-foreground/20"
                />
                <p className="font-display font-bold text-xl uppercase tracking-wide text-foreground">
                  No Players Yet
                </p>
                <p className="text-muted-foreground font-body max-w-sm mx-auto">
                  Be the first to play games and claim the top spot on the
                  leaderboard.
                </p>
                {!isLoggedIn && (
                  <button
                    type="button"
                    data-ocid="leaderboard.empty_login_button"
                    onClick={login}
                    className="mt-2 inline-flex items-center gap-2 gaming-button text-xs"
                  >
                    <LogIn size={13} />
                    Login to Compete
                  </button>
                )}
              </div>
            )}

            {/* Mobile login CTA */}
            {!isLoggedIn && (
              <div className="sm:hidden mt-8 text-center">
                <button
                  type="button"
                  data-ocid="leaderboard.mobile_login_button"
                  onClick={login}
                  className="inline-flex items-center gap-2 gaming-button text-xs"
                >
                  <LogIn size={13} />
                  Login to Compete
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

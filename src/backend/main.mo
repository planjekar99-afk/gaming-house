import Map "mo:core/Map";
import List "mo:core/List";
import WishlistLib "lib/wishlist";
import LeaderboardLib "lib/leaderboard";
import WishlistApi "mixins/wishlist-api";
import LeaderboardApi "mixins/leaderboard-api";

actor {
  // --- Wishlist state ---
  let wishlistStore : WishlistLib.WishlistStore = Map.empty();

  // --- Leaderboard / player state ---
  let playerStore : LeaderboardLib.PlayerStore = List.empty();

  // Seed sample players on init
  do { LeaderboardLib.seedSamplePlayers(playerStore) };

  // --- Mixin composition ---
  include WishlistApi(wishlistStore);
  include LeaderboardApi(playerStore);
};

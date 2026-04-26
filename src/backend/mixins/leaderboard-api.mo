import LeaderboardLib "../lib/leaderboard";
import LeaderboardTypes "../types/leaderboard";

/// Mixin exposing leaderboard public API.
/// Requires: playerStore injected from main.mo
mixin (playerStore : LeaderboardLib.PlayerStore) {

  /// Returns the top 20 leaderboard entries ranked by points
  public query func getLeaderboard() : async [LeaderboardTypes.LeaderboardEntry] {
    LeaderboardLib.getLeaderboard(playerStore);
  };

  /// Record a trial completion or full purchase for the caller
  public shared ({ caller }) func recordGameAction(gameId : Text, action : LeaderboardTypes.GameAction) : async () {
    LeaderboardLib.recordGameAction(playerStore, caller, gameId, action);
  };
};

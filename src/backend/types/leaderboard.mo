import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Points = CommonTypes.Points;

  /// Type of game action that awards points
  public type GameAction = {
    #trial;    // +10 points
    #purchase; // +50 points
  };

  /// Internal mutable player state (not shared across API boundary)
  public type PlayerInternal = {
    userId : UserId;
    var username : Text;
    var points : Points;
    var gamesCompleted : Nat;
  };

  /// Public player record (shared-safe)
  public type Player = {
    userId : Text; // Principal as Text for shareability
    username : Text;
    points : Points;
    gamesCompleted : Nat;
  };

  /// A single leaderboard entry with rank
  public type LeaderboardEntry = {
    rank : Nat;
    player : Player;
  };
};

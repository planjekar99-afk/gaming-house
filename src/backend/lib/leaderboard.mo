import List "mo:core/List";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Types "../types/leaderboard";
import CommonTypes "../types/common";

module {
  public type PlayerStore = List.List<Types.PlayerInternal>;

  /// Derive a display username from a principal (first 8 chars of text form)
  public func deriveUsername(userId : CommonTypes.UserId) : Text {
    let full = userId.toText();
    let chars = full.toArray();
    let limit = if (chars.size() < 8) { chars.size() } else { 8 };
    var result = "";
    var i = 0;
    while (i < limit) {
      result := result # Text.fromChar(chars[i]);
      i += 1;
    };
    result;
  };

  /// Seed the store with simulated sample players (10+ entries)
  public func seedSamplePlayers(store : PlayerStore) {
    // Sample players with seeded principal-like IDs and varying points
    let samples : [(Text, Text, Nat, Nat)] = [
      ("2vxsx-fae",   "Ghost",    1250, 25),
      ("rrkah-fqaaa", "Viper",    1100, 22),
      ("qoctq-giaaa", "Blade",     980, 18),
      ("aaaaa-aa",    "Nova",      870, 16),
      ("mxzaz-hqaaa", "Reaper",   760, 14),
      ("n5n4n-3qaaa", "Shadow",   640, 12),
      ("b77ix-eeaaa", "Fury",     510, 10),
      ("e3mmv-5qaaa", "Striker",  430,  8),
      ("xjngm-3yaaa", "Phantom",  320,  6),
      ("jkies-3aaaa", "Wraith",   200,  4),
      ("oicrm-psaaa", "Bandit",   150,  3),
      ("74iy4-3qaaa", "Outlaw",    80,  1),
    ];
    for ((principalText, username, points, gamesCompleted) in samples.values()) {
      let userId = Principal.fromText(principalText);
      store.add({
        userId;
        var username;
        var points;
        var gamesCompleted;
      });
    };
  };

  /// Compare two PlayerInternal by points descending
  func compareByPointsDesc(a : Types.PlayerInternal, b : Types.PlayerInternal) : { #less; #equal; #greater } {
    if (a.points > b.points) { #less }
    else if (a.points < b.points) { #greater }
    else { #equal };
  };

  /// Return top 20 players sorted by points descending, with ranks
  public func getLeaderboard(store : PlayerStore) : [Types.LeaderboardEntry] {
    let sorted = store.sort(compareByPointsDesc);
    let top20 = sorted.toArray();
    let limit = if (top20.size() < 20) { top20.size() } else { 20 };
    Array.tabulate<Types.LeaderboardEntry>(
      limit,
      func(i) {
        let p = top20[i];
        {
          rank = i + 1;
          player = {
            userId = p.userId.toText();
            username = p.username;
            points = p.points;
            gamesCompleted = p.gamesCompleted;
          };
        };
      },
    );
  };

  /// Record a game action for a principal, awarding the appropriate points.
  /// Creates player entry on first action.
  public func recordGameAction(store : PlayerStore, userId : CommonTypes.UserId, gameId : CommonTypes.GameId, action : Types.GameAction) {
    let pointsEarned : Nat = switch (action) {
      case (#trial)    { 10 };
      case (#purchase) { 50 };
    };
    switch (store.find(func(p : Types.PlayerInternal) : Bool { p.userId == userId })) {
      case (?player) {
        player.points += pointsEarned;
        player.gamesCompleted += 1;
      };
      case null {
        store.add({
          userId;
          var username = deriveUsername(userId);
          var points = pointsEarned;
          var gamesCompleted = 1;
        });
      };
    };
  };
};

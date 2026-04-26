module {
  /// Text-based user ID (Principal serialized as Text, or plain string for seeds)
  public type UserId = Text;

  /// Unix-like timestamp in nanoseconds (from Time.now())
  public type Timestamp = Int;

  /// Game identifier (matches frontend gameId strings)
  public type GameId = Text;

  /// Points scored by a player
  public type Points = Nat;
};

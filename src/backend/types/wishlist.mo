import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type GameId = CommonTypes.GameId;
  public type Timestamp = CommonTypes.Timestamp;

  /// A single entry in a user's wishlist
  public type WishlistEntry = {
    gameId : GameId;
    addedAt : Timestamp;
  };

  /// The full wishlist for a user (shared-safe: no var fields)
  public type Wishlist = [WishlistEntry];
};

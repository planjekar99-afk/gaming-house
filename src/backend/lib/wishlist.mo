import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/wishlist";
import CommonTypes "../types/common";

module {
  public type WishlistStore = Map.Map<Types.UserId, List.List<Types.WishlistEntry>>;

  /// Get all wishlist entries for a user; returns empty array if no wishlist exists
  public func getWishlist(store : WishlistStore, userId : Types.UserId) : Types.Wishlist {
    switch (store.get(userId)) {
      case (?list) { list.toArray() };
      case null { [] };
    };
  };

  /// Add a game to the user's wishlist; no-op if already present
  public func addToWishlist(store : WishlistStore, userId : Types.UserId, gameId : CommonTypes.GameId) {
    let list = switch (store.get(userId)) {
      case (?existing) { existing };
      case null {
        let fresh = List.empty<Types.WishlistEntry>();
        store.add(userId, fresh);
        fresh;
      };
    };
    // no-op if already present
    let alreadyExists = list.find(func(e : Types.WishlistEntry) : Bool { e.gameId == gameId });
    switch (alreadyExists) {
      case (?_) { /* no-op */ };
      case null {
        list.add({ gameId; addedAt = Time.now() });
      };
    };
  };

  /// Remove a game from the user's wishlist; no-op if not present
  public func removeFromWishlist(store : WishlistStore, userId : Types.UserId, gameId : CommonTypes.GameId) {
    switch (store.get(userId)) {
      case (?list) {
        let filtered = list.filter(func(e : Types.WishlistEntry) : Bool { e.gameId != gameId });
        list.clear();
        list.append(filtered);
      };
      case null { /* no-op */ };
    };
  };
};

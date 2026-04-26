import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import WishlistLib "../lib/wishlist";
import WishlistTypes "../types/wishlist";

/// Mixin exposing wishlist public API.
/// Requires: wishlistStore injected from main.mo
mixin (wishlistStore : WishlistLib.WishlistStore) {

  /// Returns the caller's wishlist as an array of game IDs with timestamps
  public shared ({ caller }) func getWishlist() : async WishlistTypes.Wishlist {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    WishlistLib.getWishlist(wishlistStore, caller.toText());
  };

  /// Add a game to the caller's wishlist
  public shared ({ caller }) func addToWishlist(gameId : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    WishlistLib.addToWishlist(wishlistStore, caller.toText(), gameId);
  };

  /// Remove a game from the caller's wishlist
  public shared ({ caller }) func removeFromWishlist(gameId : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Authentication required");
    };
    WishlistLib.removeFromWishlist(wishlistStore, caller.toText(), gameId);
  };
};


import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Order "mo:core/Order";


actor {
  type Currency = {
    stars : Nat;
    diamonds : Nat;
    rubies : Nat;
    gold : Nat;
    silver : Nat;
  };

  type EquippedItems = {
    outfit : ?Nat;
    hat : ?Nat;
    background : ?Nat;
    pet : ?Nat;
    accessory : ?Nat;
  };

  type Profile = {
    name : Text;
    username : Text;
    avatarId : Nat;
    level : Nat;
    xp : Nat;
    streak : Nat;
    currencies : Currency;
    inventory : [Nat];
    equippedItems : EquippedItems;
    friends : [Principal];
  };

  type PublicProfile = {
    username : Text;
    avatarId : Nat;
    level : Nat;
    streak : Nat;
    currencies : Currency;
  };

  type ProgressUpdate = {
    xp : Nat;
    stars : Nat;
    diamonds : Nat;
    rubies : Nat;
    gold : Nat;
    silver : Nat;
  };

  type PurchaseResult = {
    success : Bool;
    message : Text;
    newBalance : ?Currency;
  };

  let profiles = Map.empty<Principal, Profile>();
  let usernameToPrincipal = Map.empty<Text, Principal>();

  // Helper function to get caller's profile
  func getProfileInternal(p : Principal) : Profile {
    switch (profiles.get(p)) {
      case (?profile) { profile };
      case (null) { Runtime.trap("Profile not found") };
    };
  };

  public shared ({ caller }) func createProfile(name : Text, username : Text, avatarId : Nat) : async () {
    if (profiles.containsKey(caller)) {
      Runtime.trap("Profile already exists");
    };

    if (usernameToPrincipal.containsKey(username)) {
      Runtime.trap("Username already taken");
    };

    let newProfile : Profile = {
      name;
      username;
      avatarId;
      level = 1;
      xp = 0;
      streak = 0;
      currencies = {
        stars = 0;
        diamonds = 0;
        rubies = 0;
        gold = 0;
        silver = 0;
      };
      inventory = [];
      equippedItems = {
        outfit = null;
        hat = null;
        background = null;
        pet = null;
        accessory = null;
      };
      friends = [];
    };

    profiles.add(caller, newProfile);
    usernameToPrincipal.add(username, caller);
  };

  public shared ({ caller }) func getMyProfile() : async ?Profile {
    profiles.get(caller);
  };

  public query ({ caller }) func getProfileByUsername(username : Text) : async ?PublicProfile {
    switch (usernameToPrincipal.get(username)) {
      case (?principal) {
        switch (profiles.get(principal)) {
          case (?profile) {
            ?{
              username = profile.username;
              avatarId = profile.avatarId;
              level = profile.level;
              streak = profile.streak;
              currencies = profile.currencies;
            };
          };
          case (null) { null };
        };
      };
      case (null) { null };
    };
  };

  public shared ({ caller }) func updateProgress(progress : ProgressUpdate) : async () {
    let profile = getProfileInternal(caller);

    let updatedCurrencies = {
      stars = profile.currencies.stars + progress.stars;
      diamonds = profile.currencies.diamonds + progress.diamonds;
      rubies = profile.currencies.rubies + progress.rubies;
      gold = profile.currencies.gold + progress.gold;
      silver = profile.currencies.silver + progress.silver;
    };

    let updatedProfile = {
      profile with
      xp = profile.xp + progress.xp;
      currencies = updatedCurrencies;
    };

    profiles.add(caller, updatedProfile);
  };

  public shared ({ caller }) func purchaseItem(itemId : Nat, price : Currency) : async PurchaseResult {
    let profile = getProfileInternal(caller);

    if (profile.currencies.stars < price.stars or
        profile.currencies.diamonds < price.diamonds or
        profile.currencies.rubies < price.rubies or
        profile.currencies.gold < price.gold or
        profile.currencies.silver < price.silver) {
      return {
        success = false;
        message = "Insufficient funds";
        newBalance = null;
      };
    };

    let updatedCurrencies = {
      stars = profile.currencies.stars - price.stars;
      diamonds = profile.currencies.diamonds - price.diamonds;
      rubies = profile.currencies.rubies - price.rubies;
      gold = profile.currencies.gold - price.gold;
      silver = profile.currencies.silver - price.silver;
    };

    let updatedInventory = profile.inventory.concat([itemId]);

    let updatedProfile = {
      profile with
      currencies = updatedCurrencies;
      inventory = updatedInventory;
    };

    profiles.add(caller, updatedProfile);

    {
      success = true;
      message = "Purchase successful";
      newBalance = ?updatedCurrencies;
    };
  };

  public shared ({ caller }) func equipItem(slot : Text, itemId : Nat) : async () {
    let profile = getProfileInternal(caller);

    if (profile.inventory.find(func(x) { x == itemId }) == null) {
      Runtime.trap("Item not found in inventory");
    };

    let updatedEquippedItems = switch (slot) {
      case ("outfit") { { profile.equippedItems with outfit = ?itemId } };
      case ("hat") { { profile.equippedItems with hat = ?itemId } };
      case ("background") { { profile.equippedItems with background = ?itemId } };
      case ("pet") { { profile.equippedItems with pet = ?itemId } };
      case ("accessory") { { profile.equippedItems with accessory = ?itemId } };
      case (_) { Runtime.trap("Invalid slot") };
    };

    let updatedProfile = {
      profile with
      equippedItems = updatedEquippedItems;
    };

    profiles.add(caller, updatedProfile);
  };

  public shared ({ caller }) func addFriend(friendUsername : Text) : async () {
    switch (usernameToPrincipal.get(friendUsername)) {
      case (?friendPrincipal) {
        if (friendPrincipal == caller) {
          Runtime.trap("Cannot add yourself as a friend");
        };

        let profile = getProfileInternal(caller);

        if (profile.friends.find(func(p) { p == friendPrincipal }) != null) {
          Runtime.trap("Already friends");
        };

        let updatedFriends = profile.friends.concat([friendPrincipal]);

        let updatedProfile = {
          profile with
          friends = updatedFriends;
        };

        profiles.add(caller, updatedProfile);
      };
      case (null) { Runtime.trap("User not found") };
    };
  };

  public query ({ caller }) func getFriends() : async [PublicProfile] {
    let profile = getProfileInternal(caller);

    profile.friends.map(
      func(p) {
        switch (profiles.get(p)) {
          case (?friendProfile) {
            {
              username = friendProfile.username;
              avatarId = friendProfile.avatarId;
              level = friendProfile.level;
              streak = friendProfile.streak;
              currencies = friendProfile.currencies;
            };
          };
          case (null) {
            {
              username = "Unknown";
              avatarId = 0;
              level = 1;
              streak = 0;
              currencies = {
                stars = 0;
                diamonds = 0;
                rubies = 0;
                gold = 0;
                silver = 0;
              };
            };
          };
        };
      }
    );
  };

  public query ({ caller }) func getLeaderboard() : async [PublicProfile] {
    let allProfiles = profiles.toArray().map(
      func((principal, profile)) { profile }
    );

    let sortedProfiles = allProfiles.sort(
      func(a, b) {
        if (a.currencies.stars < b.currencies.stars) {
          #greater;
        } else if (a.currencies.stars > b.currencies.stars) {
          #less;
        } else {
          #equal;
        };
      }
    );

    let top20 = sortedProfiles.sliceToArray(0, Nat.min(20, sortedProfiles.size()));

    let leaderboard = top20.map(
      func(profile) {
        {
          username = profile.username;
          avatarId = profile.avatarId;
          level = profile.level;
          streak = profile.streak;
          currencies = profile.currencies;
        };
      }
    );

    leaderboard;
  };

  public shared ({ caller }) func updateStreak(increment : Bool) : async () {
    let profile = getProfileInternal(caller);

    let newStreak = if (increment) { profile.streak + 1 } else { 0 };

    let updatedProfile = {
      profile with
      streak = newStreak;
    };

    profiles.add(caller, updatedProfile);
  };
};

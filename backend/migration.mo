import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  type UserLoyaltyPoints = {
    points : Nat;
  };

  type OldActor = {
    loyaltyPoints : Map.Map<Principal, UserLoyaltyPoints>; // Loyalty points stored by principal
  };

  type NewActor = {
    phoneLoyaltyPoints : Map.Map<Text, { phoneNumber : Text; points : Nat }>; // Loyalty points stored by phone number
  };

  public func run(_old : OldActor) : NewActor {
    // KV stores are dropped in data migration - create empty loyalty points store
    { phoneLoyaltyPoints = Map.empty<Text, { phoneNumber : Text; points : Nat }>() };
  };
};

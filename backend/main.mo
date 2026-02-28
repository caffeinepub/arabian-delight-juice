import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import OutCall "http-outcalls/outcall";
import MixinStorage "blob-storage/Mixin";
import Stripe "stripe/stripe";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Type Definitions
  public type AddOn = {
    name : Text;
    extraPrice : Nat;
  };

  public type MenuItem = {
    id : Text;
    name : Text;
    category : Text;
    price : Nat;
    itemNumber : Text;
    addOns : [AddOn];
  };

  public type OrderItem = {
    itemId : Text;
    name : Text;
    qty : Nat;
    price : Nat;
  };

  public type Order = {
    orderId : Text;
    userId : Principal;
    items : [OrderItem];
    totalAmount : Nat;
    status : Text;
    createdAt : Int;
    tableNumber : ?Text;
  };

  public type Reservation = {
    reservationId : Text;
    userId : Principal;
    date : Text;
    time : Text;
    partySize : Nat;
    name : Text;
    phone : Text;
    status : Text;
  };

  public type LoyaltyPoints = {
    points : Nat;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
  };

  // Persistent Data Structures
  let menuItems = Map.empty<Text, MenuItem>();
  let orders = Map.empty<Text, Order>();
  let reservations = Map.empty<Text, Reservation>();
  let loyaltyPoints = Map.empty<Principal, LoyaltyPoints>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Authorization State
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  // ── User Profile ──────────────────────────────────────────────────────────
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ── Menu Management ───────────────────────────────────────────────────────
  public query func getMenuItems() : async [MenuItem] {
    menuItems.values().toArray();
  };

  public query func getMenuItemsByCategory(category : Text) : async [MenuItem] {
    menuItems.values().toArray().filter<MenuItem>(func(item) { item.category == category });
  };

  public shared ({ caller }) func addMenuItem(item : MenuItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add menu items");
    };
    menuItems.add(item.id, item);
  };

  // ── Order Management ──────────────────────────────────────────────────────
  public shared ({ caller }) func placeOrder(order : Order) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can place orders");
    };
    if (order.userId != caller) {
      Runtime.trap("Unauthorized: Cannot place an order on behalf of another user");
    };
    let orderId = order.orderId;
    orders.add(orderId, order);
    addPoints(order.userId, order.totalAmount);
    orderId;
  };

  public query ({ caller }) func getOrdersByUser(userId : Principal) : async [Order] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view orders");
    };
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own orders");
    };
    orders.values().toArray().filter<Order>(func(order) { order.userId == userId });
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Text, status : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let updatedOrder = {
          order with status = status;
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  // ── Loyalty Rewards ───────────────────────────────────────────────────────
  public query ({ caller }) func getUserPoints(userId : Principal) : async Nat {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own loyalty points");
    };
    switch (loyaltyPoints.get(userId)) {
      case (null) { 0 };
      case (?lp) { lp.points };
    };
  };

  func addPoints(userId : Principal, amount : Nat) {
    let pointsToAdd = amount / 10;
    switch (loyaltyPoints.get(userId)) {
      case (null) {
        loyaltyPoints.add(userId, { points = pointsToAdd });
      };
      case (?existing) {
        loyaltyPoints.add(userId, { points = existing.points + pointsToAdd });
      };
    };
  };

  public shared ({ caller }) func redeemPoints(points : Nat) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can redeem points");
    };
    if (points < 50) { Runtime.trap("Minimum redemption is 50 points") };
    switch (loyaltyPoints.get(caller)) {
      case (null) { Runtime.trap("No points to redeem") };
      case (?existing) {
        if (existing.points < points) { Runtime.trap("Insufficient points") };
        loyaltyPoints.add(caller, { points = existing.points - points });
        points;
      };
    };
  };

  // ── Table Reservation ─────────────────────────────────────────────────────
  public shared ({ caller }) func makeReservation(reservation : Reservation) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can make reservations");
    };
    if (reservation.userId != caller) {
      Runtime.trap("Unauthorized: Cannot make a reservation on behalf of another user");
    };
    let reservationId = reservation.reservationId;
    reservations.add(reservationId, reservation);
    reservationId;
  };

  public query ({ caller }) func getReservationsByUser(userId : Principal) : async [Reservation] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view reservations");
    };
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own reservations");
    };
    reservations.values().toArray().filter<Reservation>(func(res) { res.userId == userId });
  };

  public shared ({ caller }) func cancelReservation(reservationId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can cancel reservations");
    };
    switch (reservations.get(reservationId)) {
      case (null) { Runtime.trap("Reservation not found") };
      case (?reservation) {
        if (reservation.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only cancel your own reservations");
        };
        let updatedReservation = {
          reservation with status = "Cancelled";
        };
        reservations.add(reservationId, updatedReservation);
      };
    };
  };

  // Stripe integration
  var configuration : ?Stripe.StripeConfiguration = null;

  public query func isStripeConfigured() : async Bool {
    configuration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    configuration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (configuration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};

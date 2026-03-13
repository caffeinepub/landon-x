import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  type Application = {
    id : Nat;
    firstName : Text;
    lastName : Text;
    email : Text;
    brandName : Text;
    monthlyAdBudget : Text;
    platform : Text;
    message : ?Text;
    submittedAt : Int;
  };

  let applications = Map.empty<Nat, Application>();
  var nextId = 1;

  // Public endpoint - no authorization required (website visitors can submit)
  public shared func submitApplication(
    firstName : Text,
    lastName : Text,
    email : Text,
    brandName : Text,
    monthlyAdBudget : Text,
    platform : Text,
    message : ?Text,
  ) : async Nat {
    let application : Application = {
      id = nextId;
      firstName;
      lastName;
      email;
      brandName;
      monthlyAdBudget;
      platform;
      message;
      submittedAt = Time.now();
    };

    applications.add(nextId, application);
    let currentId = nextId;
    nextId += 1;
    currentId;
  };

  // Admin-only endpoint
  public query ({ caller }) func getApplications() : async [Application] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access applications");
    };
    applications.values().toArray();
  };

  // Admin-only endpoint
  public shared ({ caller }) func deleteApplication(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete applications");
    };
    applications.remove(id);
  };
};

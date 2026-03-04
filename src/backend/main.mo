import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  type RegistrationRecord = {
    id : Nat;
    fullName : Text;
    email : Text;
    phone : Text;
    university : Text;
    department : Text;
    yearOfStudy : Text;
    photoId : ?Storage.ExternalBlob;
    gdprConsent : Bool;
    timestamp : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  let records = Map.empty<Nat, RegistrationRecord>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  var nextId = 1;

  // User profile management functions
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

  // Registration system functions
  public shared ({ caller }) func submitRegistration(
    fullName : Text,
    email : Text,
    phone : Text,
    university : Text,
    department : Text,
    yearOfStudy : Text,
    photoId : ?Storage.ExternalBlob,
    gdprConsent : Bool,
  ) : async Nat {
    // Public function - no authorization check needed (anyone including guests can register)
    let id = nextId;
    let record = {
      id;
      fullName;
      email;
      phone;
      university;
      department;
      yearOfStudy;
      photoId;
      gdprConsent;
      timestamp = Time.now();
    };

    records.add(id, record);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getRegistrations() : async [RegistrationRecord] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can access registrations");
    };

    records.values().toArray();
  };

  public query ({ caller }) func getRegistrationCount() : async Nat {
    // Public query - no authorization check needed
    records.size();
  };

  public shared ({ caller }) func deleteRegistration(registrationId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete registrations");
    };

    if (not records.containsKey(registrationId)) {
      Runtime.trap("Record with id " # registrationId.toText() # " not found!");
    };

    records.remove(registrationId);
  };
};

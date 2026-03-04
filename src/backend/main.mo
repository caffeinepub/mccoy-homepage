import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Map "mo:core/Map";

actor {
  type SiteConfig = {
    name : Text;
    tagline : Text;
  };

  let initialized = Map.empty<Text, Bool>();

  var currentConfig : ?SiteConfig = null;
  var homepageVisits : Nat = 0;

  public shared ({ caller }) func init(name : Text, tagline : Text) : async () {
    switch (initialized.get("init")) {
      case (?_) { Runtime.trap("Canister already initialized") };
      case (null) {
        currentConfig := ?{
          name;
          tagline;
        };
        initialized.add("init", true);
        homepageVisits := 0;
      };
    };
  };

  public shared ({ caller }) func updateConfig(name : Text, tagline : Text) : async () {
    switch (currentConfig) {
      case (null) { Runtime.trap("No initial configuration found") };
      case (?_) {
        currentConfig := ?{
          name;
          tagline;
        };
      };
    };
  };

  public shared ({ caller }) func visitHomepage() : async () {
    homepageVisits += 1;
  };

  public query ({ caller }) func getConfig() : async SiteConfig {
    switch (currentConfig) {
      case (null) { Runtime.trap("No site configuration found") };
      case (?config) { config };
    };
  };

  public query ({ caller }) func getHomePageVisits() : async Nat {
    homepageVisits;
  };
};

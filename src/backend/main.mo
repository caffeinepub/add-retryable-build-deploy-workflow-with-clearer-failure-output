import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Int "mo:core/Int";

actor {
  public type Location = {
    name : Text;
    description : Text;
    address : Text;
    latitude : Float;
    longitude : Float;
    tags : [Text];
  };

  public type LocationType = {
    #compostPit;
    #communityResourceArea;
  };

  let locations = Map.empty<Nat, (Location, LocationType)>();
  var nextId = 1;

  // Seed data for initial locations
  public shared ({ caller }) func initializeSeedData() : async () {
    if (locations.size() == 0) {
      let seedLocations = [
        (
          {
            name = "Garden Compost";
            description = "Local community garden compost pit";
            address = "123 Garden St";
            latitude = 37.7749;
            longitude = -122.4194;
            tags = ["community", "garden"];
          },
          #compostPit,
        ),
        (
          {
            name = "Community Resource Center";
            description = "Center providing resources for underserved communities";
            address = "456 Resource Ave";
            latitude = 37.7745;
            longitude = -122.4149;
            tags = ["resources", "community"];
          },
          #communityResourceArea,
        ),
      ];

      for (item in seedLocations.values()) {
        let currentId = nextId;
        nextId += 1;
        locations.add(currentId, item);
      };
    };
  };

  public shared ({ caller }) func addLocation(location : Location, locationType : LocationType) : async Nat {
    let id = nextId;
    nextId += 1;
    locations.add(id, (location, locationType));
    id;
  };

  public query ({ caller }) func getLocation(id : Nat) : async (Location, LocationType) {
    switch (locations.get(id)) {
      case (null) { Runtime.trap("Location not found") };
      case (?location) { location };
    };
  };

  public query ({ caller }) func getAllLocations() : async [(Location, LocationType)] {
    locations.values().toArray();
  };

  public query ({ caller }) func getLocationsByType(locationType : LocationType) : async [Location] {
    let filtered = locations.entries().toArray().filter(
      func((_, (_, locType))) { locType == locationType }
    );
    filtered.map(func((_, (loc, _))) { loc });
  };
};

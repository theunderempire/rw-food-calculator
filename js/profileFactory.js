class ProfileFactory {
  buildProfilesFromJSON(json) {
    const profiles = [];
    const data = JSON.parse(json);

    for (let profile of data.profiles) {
      let newCrops = [];
      let newColonists = [];

      for (let colonist of profile.colonists) {
        newColonists.push(new Colonist(colonist.name, colonist.nutrition));
      }

      for (let cropEntry of profile.crops) {
        newCrops.push(
          new CropEntry(
            cropEntry.type,
            cropEntry.fertility * 100,
            cropEntry.tiles
          )
        );
      }

      profiles.push(new Profile(profile.name, newColonists, newCrops));
    }

    return profiles;
  }
}

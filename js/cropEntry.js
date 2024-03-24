class CropEntry {
  constructor(type, fertility, tiles) {
    this.type = type;
    this.fertility = parseFloat(fertility / 100);
    this.tiles = parseInt(tiles);
  }

  getCropFromName(cropName) {
    switch (cropName) {
      case "corn":
        return CORN;
      case "haygrass":
        return HAYGRASS;
      case "potato":
        return POTATO;
      case "rice":
        return RICE;
      case "strawberry":
        return STRAWBERRY;
    }
  }

  getNutritionPerDay() {
    const crop = this.getCropFromName(this.type);

    return this.tiles * crop.getNutritionPerDay(this.fertility);
  }

  getYieldPerDay() {
    const crop = this.getCropFromName(this.type);

    return this.tiles * crop.getYieldPerDay(this.fertility);
  }
}

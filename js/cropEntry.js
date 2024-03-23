class Crop {
  constructor(gd, sens, cYield) {
    this.gd = parseFloat(gd);
    this.sensitivity = parseFloat(sens);
    this.cYield = parseFloat(cYield);
  }

  getYieldPerDay(fert) {
    /*
        Yield per Day' =  Yield × (1 − Plant Resting[1]) × [(Fertility of Soil[2] × Fertility Factor) + 1 − Fertility Factor) ÷ Growth Time]
    */
    const p1 = this.cYield * 0.5417;
    const pFert = fert * this.sensitivity + 1 - this.sensitivity;

    return (p1 * pFert) / this.gd;
  }
}

const CORN = new Crop(11.3, 1, 22);
const POTATO = new Crop(5.8, 0.4, 11);
const RICE = new Crop(3, 1, 6);
const STRAWBERRY = new Crop(4.6, 1, 8);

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
      case "potato":
        return POTATO;
      case "rice":
        return RICE;
      case "strawberry":
        return STRAWBERRY;
    }
  }

  getYieldPerDay() {
    const crop = this.getCropFromName(this.type);

    return this.tiles * crop.getYieldPerDay(this.fertility);
  }
}

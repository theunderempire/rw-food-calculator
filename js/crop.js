class Crop {
  constructor(gd, sens, cYield, nutrition) {
    this.gd = parseFloat(gd);
    this.sensitivity = parseFloat(sens);
    this.cYield = parseFloat(cYield);
    this.nutrition = parseFloat(nutrition);
  }

  getNutritionPerDay(fert) {
    return this.nutrition * this.getYieldPerDay(fert);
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

const CORN = new Crop(11.3, 1, 22, 0.05);
const HAYGRASS = new Crop(7, 0.6, 18, 0.05);
const POTATO = new Crop(5.8, 0.4, 11, 0.05);
const RICE = new Crop(3, 1, 6, 0.05);
const STRAWBERRY = new Crop(4.6, 1, 8, 0.05);

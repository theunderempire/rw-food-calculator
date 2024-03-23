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

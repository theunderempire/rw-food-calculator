(function () {
  const CORN = new Crop(11.3, 1, 22);
  const POTATO = new Crop(5.8, 0.4, 11);
  const RICE = new Crop(3, 1, 6);
  const STRAWBERRY = new Crop(4.6, 1, 8);

  const colonistForm = $("#add_colonist_form");
  const cropForm = $("#add_crop_form");
  const colonistOutputDisplay = $("#colonist_output_display");
  const cropOutputDisplay = $("#crop_output_display");
  const mealsNeededPerDay = $("#meals_needed_per_day");
  const nutritionNeededPerDay = $("#nutrition_needed_per_day");
  const yieldPerDay = $("#yield_per_day");
  const mealsPerDay = $("#meals_yield_per_day");

  const colonists = [];
  const crops = [];

  function updateColonistsDisplay() {
    let nutrition = 0;
    colonistOutputDisplay.empty();

    for (const idx in colonists) {
      const colonist = colonists[idx];

      nutrition += parseFloat(colonist.nutrition);
      colonistOutputDisplay.append(
        `<div class="colonist">${colonist.name} ${colonist.nutrition}</div>`
      );
    }

    nutritionNeededPerDay.text(nutrition);
    mealsNeededPerDay.text(Math.ceil(nutrition / 0.9));
  }

  function getCropFromName(cropName) {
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

  function updateCropsDisplay() {
    let totalYield = 0;
    cropOutputDisplay.empty();

    for (const idx in crops) {
      const cropEntry = crops[idx];
      const crop = getCropFromName(cropEntry.type);

      totalYield +=
        parseInt(cropEntry.tiles) *
        crop.getYieldPerDay(parseFloat(cropEntry.fertility / 100));

      cropOutputDisplay.append(
        `<div class="crop">${cropEntry.type} ${cropEntry.fertility} ${cropEntry.tiles}</div>`
      );
    }

    yieldPerDay.text(totalYield);
    const mpd = Math.floor(totalYield / 10);
    mealsPerDay.text(mpd);
    console.log(totalYield, mpd);
  }

  function updateDisplay() {
    updateColonistsDisplay();
    updateCropsDisplay();
    clearForms();
  }

  function clearForms() {
    colonistForm.trigger("reset");
    cropForm.trigger("reset");
  }

  colonistForm.on("submit", (e) => {
    e.preventDefault();

    const formData = colonistForm.serializeArray();

    const newColonist = new Colonist(formData[0].value, formData[1].value);
    colonists.push(newColonist);

    updateDisplay();
  });

  cropForm.on("submit", (e) => {
    e.preventDefault();

    const formData = cropForm.serializeArray();
    const newCropEntry = new CropEntry(
      formData[0].value,
      formData[1].value,
      formData[2].value
    );

    crops.push(newCropEntry);
    updateDisplay();
  });
})();

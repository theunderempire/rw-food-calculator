(function () {
  const colonistForm = $("#add_colonist_form");
  const cropForm = $("#add_crop_form");
  const colonistOutputDisplay = $("#colonist_output_display");
  const colonistNameField = $("#colonist_name");
  const colonistNutritionField = $("#colonist_nutrition");
  const cropTypeField = $("#crop_type");
  const cropFertilityField = $("#fertility_perc");
  const cropTilesField = $("#num_tiles");
  const cropOutputDisplay = $("#crop_output_display");
  const mealsNeededPerDay = $("#meals_needed_per_day");
  const nutritionNeededPerDay = $("#nutrition_needed_per_day");
  const yieldPerDay = $("#yield_per_day");
  const mealsPerDay = $("#meals_yield_per_day");

  const storageKey = "rw-crop-calculator";
  const colonists = [];
  const crops = [];

  let editingColonist = {
    isEditing: false,
    idx: null,
  };

  let editingCrop = {
    isEditing: false,
    idx: null,
  };

  function clearForms() {
    colonistForm.trigger("reset");
    cropForm.trigger("reset");
  }

  function deleteCrop(e) {
    const i = $(e.target).attr("data-idx");

    crops.splice(i, 1);
    updateDisplay();
  }

  function deleteColonist(e) {
    const i = $(e.target).attr("data-idx");

    colonists.splice(i, 1);
    updateDisplay();
  }

  function deleteCrop(e) {
    const i = $(e.target).attr("data-idx");

    crops.splice(i, 1);
    updateDisplay();
  }

  function editColonist(e) {
    const i = $(e.target).attr("data-idx");

    editingColonist.isEditing = true;
    editingColonist.idx = i;

    colonistNameField.val(colonists[i].name);
    colonistNutritionField.val(colonists[i].nutrition);
  }

  function editCrop(e) {
    const i = $(e.target).attr("data-idx");

    editingCrop.isEditing = true;
    editingCrop.idx = i;

    console.log(crops[i]);

    cropTypeField.val(crops[i].type);
    cropFertilityField.val(crops[i].fertility);
    cropTilesField.val(crops[i].tiles);
  }

  function loadFromLocalStorage() {
    const jsonData = localStorage.getItem(storageKey);

    if (jsonData) {
      const data = JSON.parse(jsonData);

      for (let colonist of data.colonists) {
        colonists.push(new Colonist(colonist.name, colonist.nutrition));
      }

      for (let cropEntry of data.crops) {
        crops.push(
          new CropEntry(
            cropEntry.type,
            cropEntry.fertility * 100,
            cropEntry.tiles
          )
        );
      }
    }

    updateDisplay();
  }

  function saveToLocalStorage() {
    const storage = {
      colonists,
      crops,
    };

    const json = JSON.stringify(storage);
    localStorage.setItem(storageKey, json);
  }

  function updateColonistsDisplay() {
    $(".edit_colonist").off("click");
    $(".delete_colonist").off("click");

    let nutrition = 0;
    colonistOutputDisplay.empty();

    for (const idx in colonists) {
      const colonist = colonists[idx];

      nutrition += parseFloat(colonist.nutrition);
      colonistOutputDisplay.append(
        `<div class="colonist_wrapper">
          <div class="colonist">${colonist.name} ${colonist.nutrition}</div>
          <button class="edit_colonist" data-idx="${idx}">Edit</button>
          <button class="delete_colonist" data-idx="${idx}">X</button>
        </div>`
      );
    }

    nutritionNeededPerDay.text(nutrition);
    mealsNeededPerDay.text(Math.ceil(nutrition / 0.9));

    $(".edit_colonist").on("click", editColonist);
    $(".delete_colonist").on("click", deleteColonist);
  }

  function updateCropsDisplay() {
    $(".edit_crop").off("click");
    $(".delete_crop").off("click");

    let totalYield = 0;
    cropOutputDisplay.empty();

    for (const idx in crops) {
      const cropEntry = crops[idx];

      totalYield += cropEntry.getYieldPerDay();

      cropOutputDisplay.append(
        `<div class="crop_wrapper">
          <div class="crop">${cropEntry.type} ${cropEntry.fertility} ${cropEntry.tiles}</div>
          <button class="edit_crop" data-idx="${idx}">Edit</button>
          <button class="delete_crop" data-idx="${idx}">X</button>
        </div>`
      );
    }

    yieldPerDay.text(totalYield);
    mealsPerDay.text(Math.floor(totalYield / 10));

    $(".edit_crop").on("click", editCrop);
    $(".delete_crop").on("click", deleteCrop);
  }

  function updateDisplay() {
    updateColonistsDisplay();
    updateCropsDisplay();
    clearForms();
    saveToLocalStorage();
  }

  colonistForm.on("submit", (e) => {
    e.preventDefault();

    const formData = colonistForm.serializeArray();
    const newColonist = new Colonist(formData[0].value, formData[1].value);

    if (editingColonist.isEditing) {
      colonists[editingColonist.idx] = newColonist;
      editingColonist.isEditing = false;
      editingColonist.idx = null;
    } else {
      colonists.push(newColonist);
    }

    updateDisplay();
  });

  cropForm.on("submit", (e) => {
    e.preventDefault();

    const formData = cropForm.serializeArray();

    if (editingCrop) {
      const newCropEntry = new CropEntry(
        formData[0].value,
        parseFloat(formData[1].value) * 100,
        formData[2].value
      );
      crops[editingCrop.idx] = newCropEntry;
      editingCrop.isEditing = false;
      editingCrop.idx = null;
    } else {
      const newCropEntry = new CropEntry(
        formData[0].value,
        formData[1].value,
        formData[2].value
      );
      crops.push(newCropEntry);
    }

    updateDisplay();
  });

  loadFromLocalStorage();
})();

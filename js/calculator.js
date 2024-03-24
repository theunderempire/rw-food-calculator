(function () {
  const activeProfile = $("#active_profile");
  const colonistForm = $("#add_colonist_form");
  const colonistNameField = $("#colonist_name");
  const colonistNutritionField = $("#colonist_nutrition");
  const colonistOutputDisplay = $("#colonist_output_display");
  const createProfileBtn = $("#create_new_profile");
  const cropFertilityField = $("#fertility_perc");
  const cropForm = $("#add_crop_form");
  const cropOutputDisplay = $("#crop_output_display");
  const cropTilesField = $("#num_tiles");
  const cropTypeField = $("#crop_type");
  const emptyContent = $("#empty_content");
  const mealsNeededPerDay = $("#meals_needed_per_day");
  const mealsPerDay = $("#meals_yield_per_day");
  const nutritionNeededPerDay = $("#nutrition_needed_per_day");
  const profilesList = $("#profiles_list");
  const rawNutritionPerDay = $("#raw_nutrition_per_day");
  const yieldPerDay = $("#yield_per_day");

  const storageKey = "rw-crop-calculator";

  let profiles = [];
  let colonists = [];
  let crops = [];

  let currentProfileIndex = -1;

  let editingColonist = {
    isEditing: false,
    idx: null,
  };

  let editingCrop = {
    isEditing: false,
    idx: null,
  };

  function checkProfile() {
    if (!profiles.length || currentProfileIndex === -1) {
      activeProfile.hide();
      emptyContent.show();
    } else {
      emptyContent.hide();
      activeProfile.show();
    }
  }

  function clearForms() {
    colonistForm.trigger("reset");
    cropForm.trigger("reset");
  }

  function deleteColonist(e) {
    const i = getIndexFromElement(e);

    colonists.splice(i, 1);
    updateDisplay();
  }

  function deleteCrop(e) {
    const i = getIndexFromElement(e);

    crops.splice(i, 1);
    updateDisplay();
  }

  function editColonist(e) {
    const i = getIndexFromElement(e);

    editingColonist.isEditing = true;
    editingColonist.idx = i;

    colonistNameField.val(colonists[i].name);
    colonistNutritionField.val(colonists[i].nutrition);
  }

  function editCrop(e) {
    const i = getIndexFromElement(e);

    editingCrop.isEditing = true;
    editingCrop.idx = i;

    cropTypeField.val(crops[i].type);
    cropFertilityField.val(crops[i].fertility * 100);
    cropTilesField.val(crops[i].tiles);
  }

  function getIndexFromElement(e) {
    return parseInt($(e.target).attr("data-idx"));
  }

  function loadFromLocalStorage() {
    const jsonData = localStorage.getItem(storageKey);

    if (jsonData) {
      const data = JSON.parse(jsonData);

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
    }

    if (profiles.length) {
      selectProfile(0);
    } else {
      updateDisplay();
    }
  }

  function saveToLocalStorage() {
    const storage = {
      profiles,
    };

    const json = JSON.stringify(storage);
    localStorage.setItem(storageKey, json);
  }

  function selectProfile(index) {
    const selectedProfile = profiles[index];

    currentProfileIndex = index;

    colonists = selectedProfile.colonists;
    crops = selectedProfile.crops;

    updateDisplay();
  }

  function updateDisplay() {
    checkProfile();
    updateProfileDisplay();
    updateColonistsDisplay();
    updateCropsDisplay();
    clearForms();
    saveToLocalStorage();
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
          <div class="colonist">(${colonist.nutrition}) ${colonist.name}</div>
          <button class="edit_colonist" data-idx="${idx}">Edit</button>
          <button class="delete_colonist delete" data-idx="${idx}"></button>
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
    let rawNutrition = 0;
    cropOutputDisplay.empty();

    for (const idx in crops) {
      const cropEntry = crops[idx];

      totalYield += cropEntry.getYieldPerDay();
      rawNutrition += cropEntry.getNutritionPerDay();

      cropOutputDisplay.append(
        `<div class="crop_wrapper">
          <div class="crop">${cropEntry.type} ${cropEntry.fertility} ${cropEntry.tiles}</div>
          <button class="edit_crop" data-idx="${idx}">Edit</button>
          <button class="delete_crop delete" data-idx="${idx}"></button>
        </div>`
      );
    }

    yieldPerDay.text(totalYield);
    mealsPerDay.text(Math.floor(totalYield / 10));
    rawNutritionPerDay.text(rawNutrition);

    $(".edit_crop").on("click", editCrop);
    $(".delete_crop").on("click", deleteCrop);
  }

  function updateProfileDisplay() {
    let i = 0;

    profilesList.empty();
    for (const profile of profiles) {
      const profileHTML = `<div class="profile${
        i === currentProfileIndex ? " selected" : ""
      }" data-idx="${i}">${profile.name}</div>`;
      profilesList.append(profileHTML);
      i++;
    }

    $(".profile").on("click", (e) => {
      const selectedIndex = getIndexFromElement(e);

      selectProfile(selectedIndex);
    });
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

  createProfileBtn.on("click", () => {
    const newProfile = new Profile(`Profile ${profiles.length}`, [], []);
    profiles.push(newProfile);
    currentProfileIndex = profiles.length - 1;
    selectProfile(currentProfileIndex);
  });

  cropForm.on("submit", (e) => {
    e.preventDefault();

    const formData = cropForm.serializeArray();
    const newCropEntry = new CropEntry(
      formData[0].value,
      editingCrop.isEditing ? parseFloat(formData[1].value) : formData[1].value,
      formData[2].value
    );

    if (editingCrop.isEditing) {
      crops[editingCrop.idx] = newCropEntry;
      editingCrop.isEditing = false;
      editingCrop.idx = null;
    } else {
      crops.push(newCropEntry);
    }

    updateDisplay();
  });

  loadFromLocalStorage();
})();

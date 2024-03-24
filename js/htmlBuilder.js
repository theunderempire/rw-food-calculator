class HtmlBuilder {
  buildColonistItem(colonist, idx) {
    return `<div class="colonist_wrapper">
                <div class="colonist">(${colonist.nutrition}) ${colonist.name}</div>
                <button class="edit_colonist" data-idx="${idx}">Edit</button>
                <button class="delete_colonist delete" data-idx="${idx}"></button>
            </div>`;
  }

  buildCropEntryItem(cropEntry, idx) {
    return `<div class="crop_wrapper">
                <div class="crop">${cropEntry.type} ${cropEntry.fertility} ${cropEntry.tiles}</div>
                <button class="edit_crop" data-idx="${idx}">Edit</button>
                <button class="delete_crop delete" data-idx="${idx}"></button>
            </div>`;
  }
}

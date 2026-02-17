const mongoose = require("mongoose");

const adminGallerySchema = new mongoose.Schema(
  {
    image: { type: String, required: true }, // Path to the image
    siteCode: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("AdminGallery", adminGallerySchema);

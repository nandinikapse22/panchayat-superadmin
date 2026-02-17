const mongoose = require("mongoose");

const serviceCardSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const serviceDetailSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  processingTime: { type: String, required: true },
  fees: { type: String, required: true },
  procedure: { type: String, required: true },
  forms: { type: String, required: true },
  online: { type: String, required: true },
});

const galleryItemSchema = new mongoose.Schema({
  image: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const servicesSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, required: true },
    heroSubtitle: { type: String, required: true },
    sectionTitle: { type: String, required: true },
    descriptionTitle: { type: String, required: true },
    galleryTitle: { type: String, required: true },
    serviceCards: [serviceCardSchema],
    serviceDetails: [serviceDetailSchema],
    galleryItems: [galleryItemSchema],
    siteCode: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Services", servicesSchema);

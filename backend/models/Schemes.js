const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, required: true },
});

const schemeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  eligibility: { type: String, required: true },
  eligibilityValue: { type: String, required: true },
  benefits: { type: String, required: true },
  benefitsValue: { type: String, required: true },
  application: { type: String, required: true },
  applicationValue: { type: String, required: true },
  moreInfo: { type: String, required: true },
  moreInfoLink: { type: String, required: true },
});

const progressPhotoSchema = new mongoose.Schema({
  image: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
});

const schemesSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, required: true },
    heroSubtitle: { type: String, required: true },
    projectsTitle: { type: String, required: true },
    ongoingTab: { type: String, required: true },
    completedTab: { type: String, required: true },
    plannedTab: { type: String, required: true },
    ongoingProjects: [projectSchema],
    completedProjects: [projectSchema],
    plannedProjects: [projectSchema],
    availableSchemesTitle: { type: String, required: true },
    schemes: [schemeSchema],
    progressPhotosTitle: { type: String, required: true },
    progressPhotos: [progressPhotoSchema],
    siteCode: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Schemes", schemesSchema);

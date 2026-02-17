const mongoose = require("mongoose");

const villageStatsSchema = new mongoose.Schema(
  {
    population: {
      type: Number,
      required: true,
      default: 5000,
    },
    households: {
      type: Number,
      required: true,
      default: 1200,
    },
    area: {
      type: Number,
      required: true,
      default: 10,
    },
    literacy: {
      type: Number,
      required: true,
      default: 85,
    },
    siteCode: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Ensure only one document exists per siteCode
villageStatsSchema.index({ siteCode: 1 }, { unique: true });

module.exports = mongoose.model("VillageStats", villageStatsSchema);

const mongoose = require("mongoose");

const adminSchemeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    status: { type: String, required: true },
    siteCode: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("AdminScheme", adminSchemeSchema);

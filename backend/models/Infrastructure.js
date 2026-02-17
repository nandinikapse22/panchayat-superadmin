const mongoose = require("mongoose");

const infrastructureSchema = new mongoose.Schema(
  {
    facilities: [
      {
        type: String,
        required: true,
      },
    ],
    siteCode: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Infrastructure", infrastructureSchema);

const mongoose = require("mongoose");

const adminStructureSchema = new mongoose.Schema(
  {
    structures: [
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

module.exports = mongoose.model("AdminStructure", adminStructureSchema);

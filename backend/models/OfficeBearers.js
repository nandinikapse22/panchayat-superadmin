const mongoose = require("mongoose");

const officeBearerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  contact: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  image: {
    type: String, // URL to image
    required: true,
  },
});

const officeBearersSchema = new mongoose.Schema(
  {
    bearers: [officeBearerSchema],
    siteCode: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("OfficeBearers", officeBearersSchema);

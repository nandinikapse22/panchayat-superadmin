const mongoose = require("mongoose");

const adminContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now },
  siteCode: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("AdminContactMessage", adminContactMessageSchema);
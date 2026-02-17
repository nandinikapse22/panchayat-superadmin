const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  siteCode: {
    type: String,
    default: "gram-p", // Default site code for backward compatibility
  },
});

module.exports = mongoose.model("Admin", adminSchema);

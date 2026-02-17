const mongoose = require("mongoose");

const wardMemberSchema = new mongoose.Schema({
  ward: {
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

const wardMembersSchema = new mongoose.Schema(
  {
    members: [wardMemberSchema],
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
wardMembersSchema.index({ siteCode: 1 }, { unique: true });

module.exports = mongoose.model("WardMembers", wardMembersSchema);

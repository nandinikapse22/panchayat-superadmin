const mongoose = require("mongoose");

const visionMissionSchema = new mongoose.Schema(
  {
    vision: {
      title: {
        type: String,
        required: true,
        default: "Vision",
      },
      content: {
        type: String,
        required: true,
        default:
          "To transform Tandgaon into a self-reliant model village ensuring sustainable infrastructure, transparency, and inclusive development.",
      },
    },
    mission: {
      title: {
        type: String,
        required: true,
        default: "Mission",
      },
      content: {
        type: String,
        required: true,
        default:
          "Deliver efficient public services, implement government schemes effectively, and strengthen citizen participation in governance.",
      },
    },
    coreValues: {
      title: {
        type: String,
        required: true,
        default: "Core Values",
      },
      values: [
        {
          type: String,
          required: true,
        },
      ],
    },
    tagline: {
      type: String,
      default: '"Together we live, together we grow!"',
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
visionMissionSchema.index({ siteCode: 1 }, { unique: true });

module.exports = mongoose.model("VisionMission", visionMissionSchema);

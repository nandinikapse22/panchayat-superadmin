const mongoose = require("mongoose");

const adminNoticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    pdf: { type: String, required: false },
    siteCode: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("AdminNotice", adminNoticeSchema);

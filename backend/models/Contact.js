const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    heroTitle: { type: String, required: true },
    heroSubtitle: { type: String, required: true },
    formTitle: { type: String, required: true },
    formDescription: { type: String, required: true },
    contactInfoTitle: { type: String, required: true },
    addressTitle: { type: String, required: true },
    addressText: { type: String, required: true },
    phoneTitle: { type: String, required: true },
    phoneText: { type: String, required: true },
    emailTitle: { type: String, required: true },
    emailText: { type: String, required: true },
    officeHoursTitle: { type: String, required: true },
    officeHoursText: { type: String, required: true },
    siteCode: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Contact", contactSchema);

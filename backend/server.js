const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to MongoDB
mongoose
  .connect(
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/notices", require("./routes/notices"));
app.use("/api/meetings", require("./routes/meetings"));
app.use("/api/media", require("./routes/media"));
app.use("/api/services", require("./routes/services"));
app.use("/api/vision-mission", require("./routes/visionMission"));
app.use("/api/village-stats", require("./routes/villageStats"));
app.use("/api/office-bearers", require("./routes/officeBearers"));
app.use("/api/ward-members", require("./routes/wardMembers"));
app.use("/api/admin-structure", require("./routes/adminStructure"));
app.use("/api/infrastructure", require("./routes/infrastructure"));
app.use("/api/schemes", require("./routes/schemes"));
app.use("/api/gallery", require("./routes/gallery"));
app.use("/api/contact", require("./routes/contact"));

// Admin routes
app.use("/api/admin/dashboard", require("./routes/adminDashboard"));
app.use("/api/admin/schemes", require("./routes/adminSchemes"));
app.use("/api/admin/notices", require("./routes/adminNotices"));
app.use("/api/admin/gallery", require("./routes/adminGallery"));
app.use(
  "/api/admin/contact-messages",
  require("./routes/adminContactMessages"),
);

const PORT = process.env.PORT || 54112;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const Company = require("./models/Company");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public")); // serve index.html

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Create Company
app.post("/company", async (req, res) => {
  try {
    const company = await Company.create(req.body);
    res.json(company);
  } catch (err) {
    res.status(400).json(err);
  }
});

// Get All Companies
app.get("/company", async (req, res) => {
  const companies = await Company.find();
  res.json(companies);
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("======================================");
  console.log(`🚀 Server running: http://localhost:${PORT}`);
  console.log(`📂 API Endpoint: http://localhost:${PORT}/company`);
  console.log("======================================");
});
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  position: String,
  salary: Number,
  department: String
});

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  industry: String,
  location: String,
  foundedYear: Number,
  employees: [employeeSchema], // Embedded documents
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Company", companySchema);
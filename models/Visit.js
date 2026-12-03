const mongoose = require("mongoose");

const visitSchema = new mongoose.Schema({
  activity: { type: String, required: true },
  count: { type: Number, required: true, min: 1, default: 1 },
  timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Visits", visitSchema, "Fort_Henry");
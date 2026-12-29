const mongoose = require("mongoose");

module.exports = mongoose.model("Todo", new mongoose.Schema(
  { title: { type: String, required: true }, done: { type: Boolean, default: false } },
  { timestamps: true }
));

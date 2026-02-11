const mongoose = require("mongoose");

// Each flavour combination
const combinationSchema = new mongoose.Schema({
  ingredients: {
    type: [String],
    required: true
  },
  recipe: {
    type: String,
    required: true
  }
});

// Main flavour schema
const flavourSchema = new mongoose.Schema(
  {
    baseIngredient: {
      type: String,
      required: true,
      unique: true
    },
    pairs: {
      type: [combinationSchema],
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Flavour", flavourSchema);

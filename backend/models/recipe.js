const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  name: String,
  ingredients: [String],
  steps: [String],
  image: String,
  prepTime: { type: Number, default: 15 }, // in minutes
  servings: { type: Number, default: 1 },
  difficulty: { 
    type: String, 
    enum: ['Easy', 'Medium', 'Hard'], 
    default: 'Easy' 
  }
}, { timestamps: true });

module.exports = mongoose.model("Recipe", recipeSchema);

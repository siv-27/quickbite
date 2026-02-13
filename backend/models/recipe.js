const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ingredients: [String],
  steps: [String],
  prepTime: Number,
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
  servings: Number,
  image: String,
  isVeg: { type: Boolean, default: false },
  isSpicy: { type: Boolean, default: false },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Tracks who created it
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);
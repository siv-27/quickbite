const User = require("../models/User");

exports.saveRecipe = async (req, res) => {
  try {
    const { recipeId } = req.body;
    if (!recipeId) return res.status(400).json({ error: "recipeId missing" });

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (!user.savedRecipes.includes(recipeId)) {
      user.savedRecipes.push(recipeId);
      await user.save();
    }

    res.json({ message: "Recipe saved successfully" });
  } catch (err) {
    console.log("Error saving recipe:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getSavedRecipes = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("savedRecipes");
    res.json(user.savedRecipes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteSavedRecipe = async (req, res) => {
  try {
    const { recipeId } = req.params; // Using params is standard for DELETE requests

    const user = await User.findByIdAndUpdate(
      req.userId,
      { $pull: { savedRecipes: recipeId } }, // Removes the specific ID from the array
      { new: true } // Returns the updated document
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "Recipe removed successfully", savedRecipes: user.savedRecipes });
  } catch (err) {
    console.log("Error deleting recipe:", err);
    res.status(500).json({ error: err.message });
  }
};
exports.getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate("savedRecipes");
    if (!user || user.savedRecipes.length === 0) {
      // If new user, just return the newest recipes
      const fallback = await Recipe.find().sort({ createdAt: -1 }).limit(4);
      return res.json(fallback);
    }

    // 1. Calculate tag frequency
    const preferences = {};
    user.savedRecipes.forEach(recipe => {
      recipe.tags.forEach(tag => {
        preferences[tag] = (preferences[tag] || 0) + 1;
      });
    });

    // 2. Fetch recipes the user hasn't saved yet
    const savedIds = user.savedRecipes.map(r => r._id.toString());
    const allRecipes = await Recipe.find({ _id: { $nin: savedIds } });

    // 3. Score recipes based on tag matches
    const scoredRecipes = allRecipes.map(recipe => {
      let score = 0;
      recipe.tags.forEach(tag => {
        if (preferences[tag]) {
          score += preferences[tag]; // Weighting by how often they liked this tag
        }
      });
      return { ...recipe._doc, score };
    });

    // 4. Sort by score and take top 4
    const recommendations = scoredRecipes
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
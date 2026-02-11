const Recipe = require("../models/recipe");

exports.generateRecipe = async (req, res) => {
  try {
    // 1. Normalize user input to lowercase
    const userIngredients = req.body.ingredients.map(i => i.toLowerCase().trim());

    if (!userIngredients || userIngredients.length === 0) {
      return res.status(400).json({ error: "Please enter some ingredients!" });
    }

    const recipes = await Recipe.find();

    let bestMatch = null;
    let minMissingCount = Infinity; // We want the lowest number
    let maxMatchCount = 0;

    recipes.forEach((recipe) => {
      const recipeIngs = recipe.ingredients.map(i => i.toLowerCase().trim());
      
      // How many of the user's ingredients are in this recipe?
      const matched = recipeIngs.filter(ing => userIngredients.includes(ing));
      
      // How many ingredients does this recipe need that the user DOES NOT have?
      const missing = recipeIngs.filter(ing => !userIngredients.includes(ing));

      // BEST MATCH LOGIC:
      // A recipe is a "Best Match" if:
      // 1. It has the fewest missing ingredients.
      // 2. If missing counts are equal, pick the one with more matches.
      if (matched.length > 0) {
        if (missing.length < minMissingCount) {
          minMissingCount = missing.length;
          maxMatchCount = matched.length;
          bestMatch = recipe;
        } else if (missing.length === minMissingCount) {
          if (matched.length > maxMatchCount) {
            maxMatchCount = matched.length;
            bestMatch = recipe;
          }
        }
      }
    });

    if (!bestMatch) {
      return res.status(404).json({ error: "We couldn't find a recipe using those ingredients." });
    }

    // Prepare final data for frontend
    const finalUsed = bestMatch.ingredients.filter(ing => 
      userIngredients.includes(ing.toLowerCase())
    );
    const finalMissing = bestMatch.ingredients.filter(ing => 
      !userIngredients.includes(ing.toLowerCase())
    );

    res.json({
      _id: bestMatch._id, // IMPORTANT: Need this for the "Save" and "View" features
      name: bestMatch.name,
      usedIngredients: finalUsed,
      missingIngredients: finalMissing,
      steps: bestMatch.steps,
      prepTime: bestMatch.prepTime || 15,
      servings: bestMatch.servings || 1,
      difficulty: bestMatch.difficulty || "Easy"
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({}, "name ingredients steps image");
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.json(recipe);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

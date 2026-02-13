const Recipe = require("../models/recipe");
const { generateAIRecipe } = require("../utils/GeminiGenerator");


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
    const recipes = await Recipe.find({}, "name ingredients steps image isVeg isSpicy prepTime");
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
exports.filterRecipes = async (req, res) => {
  try {
    const { difficulty, budget } = req.query;

    const filter = {};

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (budget) {
      filter.estimatedCost = { $lte: budget };
    }

    const recipes = await Recipe.find(filter);

    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateRecipeFields = async (req, res) => {
  try {
    const result = await Recipe.updateMany(
      {},
      [
        {
          $set: {
            isVeg: { $cond: [{ $in: ["egg", "$ingredients"] }, false, true] },
            isSpicy: { $cond: [{ $in: ["chili", "$ingredients"] }, true, false] }
          }
        }
      ]
    );
    res.json({ 
      success: true, 
      message: `Updated ${result.modifiedCount} recipes with isVeg and isSpicy fields` 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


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
    const recipes = await Recipe.find({}, "name ingredients steps image isVeg isSpicy prepTime");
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
exports.filterRecipes = async (req, res) => {
  try {
    const { difficulty, budget } = req.query;

    const filter = {};

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    if (budget) {
      filter.estimatedCost = { $lte: budget };
    }

    const recipes = await Recipe.find(filter);

    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateRecipeFields = async (req, res) => {
  try {
    const result = await Recipe.updateMany(
      {},
      [
        {
          $set: {
            isVeg: { $cond: [{ $in: ["egg", "$ingredients"] }, false, true] },
            isSpicy: { $cond: [{ $in: ["chili", "$ingredients"] }, true, false] }
          }
        }
      ]
    );
    res.json({ 
      success: true, 
      message: `Updated ${result.modifiedCount} recipes with isVeg and isSpicy fields` 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.uploadRecipe = async (req, res) => {
  try {
    const { 
      name, 
      ingredients, 
      steps, 
      prepTime, 
      difficulty, 
      servings, 
      image, 
      isVeg, 
      isSpicy 
    } = req.body;

    // Simple validation
    if (!name || !ingredients || !steps) {
      return res.status(400).json({ error: "Name, ingredients, and steps are required." });
    }

    const newRecipe = new Recipe({
      name,
      ingredients, // Expecting an array of strings
      steps,       // Expecting an array of strings
      prepTime: Number(prepTime),
      difficulty: difficulty || "Medium",
      servings: Number(servings) || 1,
      image,
      isVeg: isVeg || false,
      isSpicy: isSpicy || false,
      // If you have auth middleware, req.user.id will track who made it
      author: req.user ? req.user.id : null 
    });

    const savedRecipe = await newRecipe.save();
    
    res.status(201).json({
      success: true,
      message: "Recipe uploaded successfully!",
      recipe: savedRecipe
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.hybridRecipeSearch = async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ error: "Please enter some ingredients!" });
    }

    // Step 1: Try matching with DB
    const recipes = await Recipe.find();
    let bestMatch = null;
    let minMissingCount = Infinity;
    let maxMatchCount = 0;

    recipes.forEach((recipe) => {
      const recipeIngs = recipe.ingredients.map(i => i.toLowerCase().trim());
      const matched = recipeIngs.filter(ing => ingredients.includes(ing.toLowerCase()));
      const missing = recipeIngs.filter(ing => !ingredients.includes(ing.toLowerCase()));

      if (matched.length > 0) {
        if (missing.length < minMissingCount) {
          minMissingCount = missing.length;
          maxMatchCount = matched.length;
          bestMatch = recipe;
        } else if (missing.length === minMissingCount && matched.length > maxMatchCount) {
          maxMatchCount = matched.length;
          bestMatch = recipe;
        }
      }
    });

    // Step 2: Decide if AI should be used
    const matchScore = bestMatch ? (maxMatchCount / bestMatch.ingredients.length) * 100 : 0;

    if (matchScore >= 60 && bestMatch) {
      return res.json({
        source: "database",
        recipe: bestMatch,
      });
    }

    // Step 3: Call AI inside async function
    const aiRecipe = await generateAIRecipe(ingredients);

    return res.json({
      source: "ai",
      recipe: aiRecipe,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

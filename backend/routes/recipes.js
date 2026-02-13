const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");
const { filterRecipes } = require("../controllers/recipeController");
const  protect  = require("../middleware/authMiddleware");

router.post("/generate", recipeController.generateRecipe);

router.post("/", protect, recipeController.uploadRecipe)
router.post("/hybrid-search", recipeController.hybridRecipeSearch);
;
router.post("/update-fields", recipeController.updateRecipeFields);
router.get("/:id", recipeController.getRecipeById);
router.get("/filter", filterRecipes);
router.get("/", recipeController.getAllRecipes);

module.exports = router;

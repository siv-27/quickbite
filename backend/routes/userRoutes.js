const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

router.post("/save-recipe", auth, userController.saveRecipe);
router.get("/saved-recipes", auth, userController.getSavedRecipes);
router.delete("/saved-recipes/:recipeId", auth, userController.deleteSavedRecipe);

module.exports = router;

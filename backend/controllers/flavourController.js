const Flavour = require("../models/flavour");

// POST: get flavour pairs based on ingredient
exports.getFlavoursByIngredient = async (req, res) => {
  try {
    const { ingredient } = req.body;

    if (!ingredient) {
      return res.status(400).json({ message: "Ingredient is required" });
    }

    const flavour = await Flavour.findOne({
      baseIngredient: ingredient.toLowerCase()
    });

    if (!flavour) {
      return res.status(404).json({ message: "No flavour matches found" });
    }

    res.json(flavour);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

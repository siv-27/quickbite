const express = require("express");
const router = express.Router();
const {
  getFlavoursByIngredient
} = require("../controllers/flavourController");

router.post("/match", getFlavoursByIngredient);

module.exports = router;

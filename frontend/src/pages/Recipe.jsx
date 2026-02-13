import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/authContext"; // Import AuthContext
import { Bookmark, CheckCircle, AlertCircle } from "lucide-react"; // Optional: for icons
import "./Recipe.css";



export default function RecipeCreator() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext); // Get user for authorization

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;
    setLoading(true);
    setError("");
    setRecipe(null);

    try {
      const res = await api.post("/recipes/generate", {
        ingredients: ingredients
          .split(",")
          .map((i) => i.trim().toLowerCase()),
      });
      setRecipe(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setError("No matching recipe found for these ingredients.");
    } finally {
      setLoading(false);
    }
  };

  // --- NEW: Save Function ---
  const handleSave = async () => {
    if (!user) {
      alert("Please log in to save recipes!");
      return;
    }

    try {
      await api.post(
        "/user/save-recipe",
        { recipeId: recipe._id }, // Uses the _id sent by your updated controller
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      alert("⭐ Recipe saved to your favorites!");
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Failed to save recipe. It might already be in your favorites.");
    }
  };

  return (
    <div className="creator-container">
      <div className="creator-card">
        <h2>🍳 Recipe Finder</h2>
        <p className="subtitle">Enter the ingredients you have, and we'll find the best match!</p>

        <div className="input-section">
          <textarea
            rows="3"
            placeholder="e.g. egg, onion, tomato"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
          <button 
            className={`generate-btn ${loading ? 'loading' : ''}`} 
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Searching..." : "Generate Recipe"}
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        {recipe && (
          <div className="result-section">
            <hr className="result-divider" />
            
            <div className="result-header">
              <h3 className="recipe-title">{recipe.name}</h3>
              {user && (
                <button className="save-icon-btn" onClick={handleSave} title="Save to Favorites">
                  <Bookmark size={22} />
                </button>
              )}
            </div>

            <div className="ingredient-status">
              <div className="status-item used">
                <strong>✅ You Have:</strong>
                <p>{recipe.usedIngredients.join(", ")}</p>
              </div>

              <div className={`status-item ${recipe.missingIngredients.length > 0 ? 'missing' : 'perfect'}`}>
                <strong>
                  {recipe.missingIngredients.length > 0 ? '❌ Missing Items:' : '🎉 Perfect Match!'}
                </strong>
                <p>
                  {recipe.missingIngredients.length > 0
                    ? recipe.missingIngredients.join(", ")
                    : "You have everything you need!"}
                </p>
              </div>
            </div>

            <div className="steps-container">
              <h4>📝 Cooking Instructions:</h4>
              <ol>
                {recipe.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
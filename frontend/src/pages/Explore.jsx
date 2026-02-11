import { useEffect, useState } from "react";
import api from "../api/axios";
import RecipeCard from "../components/RecipeCard";
import "./Explore.css"; // Create this file

export default function Explore() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/recipes")
      .then((res) => setRecipes(res.data))
      .catch((err) => console.error("Error fetching recipes:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="explore-loader">
        <div className="spinner"></div>
        <p>Gathering fresh recipes...</p>
      </div>
    );
  }

  return (
    <div className="explore-container">
      <header className="explore-header">
        <div className="header-text">
          <h2>🍽️ Explore Recipes</h2>
          <p>Discover delicious meals based on what you love.</p>
        </div>
        {/* You can add a filter or search bar here later */}
      </header>

      {recipes.length === 0 ? (
        <div className="no-recipes">
          <p>No recipes found. Check back later!</p>
        </div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
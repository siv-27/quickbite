import { useEffect, useState, useMemo } from "react";
import api from "../api/axios";
import RecipeCard from "../components/RecipeCard";
import { Search, Filter } from "lucide-react";
import "./Explore.css";

export default function Explore() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    veg: false,
    spicy: false,
    quick: false,
  });

  useEffect(() => {
    api.get("/recipes")
      .then((res) => {
        setRecipes(res.data);
      })
      .catch((err) => console.error("Error fetching recipes:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    console.debug("Explore: recipes fetched:", recipes.length, "filters:", filters, "search:", searchTerm);
  }, [recipes, filters, searchTerm]);

  const filteredRecipes = useMemo(() => {
    let result = Array.isArray(recipes) ? recipes : [];

    // Search filter
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter((recipe) =>
        (recipe.name || "").toLowerCase().includes(q)
      );
    }

    // Category filters
    if (filters.veg) {
      result = result.filter((recipe) => Boolean(recipe.isVeg) === true);
    }
    if (filters.spicy) {
      result = result.filter((recipe) => Boolean(recipe.isSpicy) === true);
    }
    if (filters.quick) {
      result = result.filter((recipe) => {
        const t = Number(recipe.prepTime);
        return !Number.isNaN(t) && t <= 15;
      });
    }

    return result;
  }, [searchTerm, filters, recipes]);

  const handleFilterChange = (filterName) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: !prev[filterName],
    }));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setFilters({ veg: false, spicy: false, quick: false });
  };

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
         <div className="global-floating-icons">
      <span>🥕</span>
      <span>🍅</span>
      <span>🥦</span>
      <span>🌶️</span>
      <span>🥬</span>
      <span>🧄</span>
      <span>🍆</span>
      <span>🌽</span>
    </div>
      <header className="explore-header">
        <div className="header-text">
          <h2>Explore Recipes</h2>
          <p>Discover delicious meals crafted just for your taste</p>
        </div>
      </header>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search recipes by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-buttons">
          <button
            className={`filter-btn ${filters.veg ? "active" : ""}`}
            onClick={() => handleFilterChange("veg")}
          >
            🥗 Vegetarian
          </button>
          <button
            className={`filter-btn ${filters.spicy ? "active" : ""}`}
            onClick={() => handleFilterChange("spicy")}
          >
            🌶️ Spicy
          </button>
          <button
            className={`filter-btn ${filters.quick ? "active" : ""}`}
            onClick={() => handleFilterChange("quick")}
          >
            ⚡ Quick (≤15m)
          </button>
          {(searchTerm || filters.veg || filters.spicy || filters.quick) && (
            <button className="reset-btn" onClick={resetFilters}>
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>
          Found <span className="count">{filteredRecipes.length}</span> recipe{filteredRecipes.length !== 1 ? "s" : ""}
        </p>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="no-recipes">
          <div className="no-recipes-content">
            <p className="no-recipes-emoji">🍳</p>
            <h3>No recipes found</h3>
            <p>Try adjusting your search or filters to discover delicious recipes!</p>
            {(searchTerm || filters.veg || filters.spicy || filters.quick) && (
              <button className="reset-btn-large" onClick={resetFilters}>
                Clear Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}
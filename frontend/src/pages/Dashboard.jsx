import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/authContext";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard"; // Reuse your polished component!
import { Trash2, UtensilsCrossed } from "lucide-react";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetchSavedRecipes();
  }, [user]);

  const fetchSavedRecipes = async () => {
    if (!user?.token) return;
    try {
      const res = await api.get("/user/saved-recipes", {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setRecipes(res.data);
    } catch (err) {
      console.error("Failed to fetch", err);
    } finally {
      setLoading(false);
    }
  };

  const removeRecipe = async (id) => {
    if (!window.confirm("Remove this recipe from your collection?")) return;
    try {
      await api.delete(`/user/saved-recipes/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setRecipes(recipes.filter(r => r._id !== id));
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Failed to remove recipe");
    }
  };

  if (loading) return <div className="dash-loader">Cooking up your dashboard...</div>;

  return (
    <div className="dashboard-container">
      <header className="dash-header">
        <h1>Welcome back, {user?.name || "Chef"}!</h1>
        <div className="stats-bar">
          <p><UtensilsCrossed size={18} /> You have <strong>{recipes.length}</strong> recipes saved</p>
        </div>
      </header>

      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🍳</div>
          <h3>Your cookbook is empty</h3>
          <p>Saved recipes will appear here for quick access.</p>
          <Link to="/" className="explore-btn">Find Recipes</Link>
        </div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((r) => (
            <div key={r._id} className="dashboard-card-wrapper">
              <RecipeCard recipe={r} />
              {/* Overlaying a styled delete button */}
              <button 
                className="remove-btn" 
                onClick={(e) => { e.stopPropagation(); removeRecipe(r._id); }}
                title="Remove from saved"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
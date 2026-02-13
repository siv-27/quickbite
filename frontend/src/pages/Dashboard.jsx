import { useEffect, useState, useContext, useCallback, useMemo } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/authContext";
import { Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard"; // Reuse your polished component!
import { Trash2, UtensilsCrossed,Plus } from "lucide-react";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      if (!user?.token) {
        if (mounted) {
          setRecipes([]);
          setLoading(false);
        }
        return;
      }

      try {
        const res = await api.get("/user/saved-recipes", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (mounted) setRecipes(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to fetch saved recipes:", err);
        if (mounted) setRecipes([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [user]);

  const displayedRecipes = useMemo(() => {
    let list = Array.isArray(recipes) ? recipes.slice() : [];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter((r) => (r.name || "").toLowerCase().includes(q));
    }

    if (sortBy) {
      switch (sortBy) {
        case "name-asc":
          list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
          break;
        case "name-desc":
          list.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
          break;
        case "prep-asc":
          list.sort((a, b) => (Number(a.prepTime) || 0) - (Number(b.prepTime) || 0));
          break;
        case "prep-desc":
          list.sort((a, b) => (Number(b.prepTime) || 0) - (Number(a.prepTime) || 0));
          break;
        default:
          break;
      }
    }

    return list;
  }, [recipes, search, sortBy]);

  const removeRecipe = useCallback(
    async (id) => {
      if (!user?.token) {
        alert("You must be logged in to remove saved recipes.");
        return;
      }

      if (!window.confirm("Remove this recipe from your collection?")) return;

      setRemovingId(id);
      // optimistic update
      const previous = recipes;
      setRecipes((prev) => prev.filter((r) => r._id !== id));
      try {
        await api.delete(`/user/saved-recipes/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
      } catch (err) {
        // rollback
        setRecipes(previous);
        console.error("Failed to remove recipe:", err);
        alert("Failed to remove recipe. Please try again.");
      } finally {
        setRemovingId(null);
      }
    },
    [recipes, user]
  );

  if (loading) return <div className="dash-loader">Cooking up your dashboard...</div>;

  if (!user) {
    return (
      <div className="dashboard-container">
        <header className="dash-header">
          <h1>Welcome!</h1>
          <p>
            Please <Link to="/login">log in</Link> or <Link to="/register">register</Link> to see your saved
            recipes.
          </p>
        </header>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dash-header">
       <div className="dash-title-row">
          <h1>Welcome back, {user?.name || "Chef"}!</h1>
          {/* New Create Button in Header */}
          <Link to="/create" className="create-nav-btn">
            <Plus size={18} /> Create Recipe
          </Link>
        </div>
        <div className="stats-bar">
          <p>
            <UtensilsCrossed size={18} /> You have <strong>{recipes.length}</strong> recipes saved
          </p>

          <div className="dash-controls">
            <input
              className="dash-search"
              type="search"
              placeholder="Search saved recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search saved recipes"
            />

            <select
              className="dash-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort saved recipes"
            >
              <option value="">Sort</option>
              <option value="name-asc">Name ↑</option>
              <option value="name-desc">Name ↓</option>
              <option value="prep-asc">Prep time ↑</option>
              <option value="prep-desc">Prep time ↓</option>
            </select>

            {search && (
              <button className="clear-search" onClick={() => setSearch("")}>Clear</button>
            )}
          </div>
        </div>
      </header>

      {recipes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🍳</div>
          <h3>Your cookbook is empty</h3>
          <p>Saved recipes will appear here for quick access.</p>
          <Link to="/" className="explore-btn">
            Find Recipes
          </Link>
        </div>
      ) : (
        <>
          {displayedRecipes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No saved recipes match</h3>
              <p>Try clearing your search or changing the sort.</p>
              <div style={{ marginTop: 12 }}>
                <button
                  className="clear-search"
                  onClick={() => {
                    setSearch("");
                    setSortBy("");
                  }}
                >
                  Clear filters
                </button>
              </div>
            </div>
          ) : (
            <div className="recipe-grid recipe-row">
              {displayedRecipes.map((r) => (
                <div key={r._id} className="dashboard-card-wrapper">
                  <RecipeCard recipe={r} />
                  {/* Overlaying a styled delete button */}
                  <button
                    className="remove-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeRecipe(r._id);
                    }}
                    title="Remove from saved"
                    aria-label={`Remove ${r.name} from saved recipes`}
                    disabled={removingId === r._id}
                  >
                    {removingId === r._id ? "Removing..." : <Trash2 size={18} />}
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

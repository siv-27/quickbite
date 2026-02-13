import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { Clock, Leaf, Flame, ChefHat } from "lucide-react";
import "./RecipeCard.css";

export default function RecipeCard({ recipe, variant = "" }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleViewDetails = (e) => {
    e.preventDefault();
    if (user) {
      navigate(`/recipe/${recipe._id}`);
    } else {
      navigate("/", { state: { from: `/recipe/${recipe._id}` } });
    }
  };

  return (
    <div
      className={"rc-recipe-card" + (variant === "single" ? " rc-recipe-card--single" : "")}
      onClick={handleViewDetails}
    >
      <div className="rc-card-image-wrapper">
        <img
          src={recipe.image || "https://via.placeholder.com/300?text=No+Image"}
          alt={recipe.name}
          className="rc-recipe-card-img"
          referrerPolicy="no-referrer"
        />

        {/* Quick Info Badges Overlay */}
        <div className="rc-badge-container">
          {recipe.isVeg && (
            <span className="rc-badge rc-badge-veg">
              <Leaf size={13} /> Veg
            </span>
          )}
          {recipe.isSpicy && (
            <span className="rc-badge rc-badge-spicy">
              <Flame size={13} /> Spicy
            </span>
          )}
          {recipe.prepTime && recipe.prepTime <= 15 && (
            <span className="rc-badge rc-badge-quick">
              <Clock size={13} /> {recipe.prepTime}m
            </span>
          )}
        </div>

        {/* Gradient Overlay */}
        <div className="rc-card-overlay"></div>
      </div>

      <div className="rc-card-info">
        <div className="rc-card-header">
          <ChefHat size={16} className="rc-chef-icon" />
          <h3>{recipe.name}</h3>
        </div>

        <div className="rc-card-meta">
          {recipe.ingredients && (
            <span className="rc-meta-item">
              🧂 {recipe.ingredients.length} Items
            </span>
          )}
          {recipe.prepTime && (
            <span className="rc-meta-item">
              ⏱️ {recipe.prepTime}m
            </span>
          )}
        </div>

        <button className="rc-view-btn">
          {user ? "Explore Recipe" : "Login to Explore"}
        </button>
      </div>
    </div>
  );
}
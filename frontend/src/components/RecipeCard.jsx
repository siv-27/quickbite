  import { useNavigate } from "react-router-dom";
  import { useContext } from "react";
  import { AuthContext } from "../context/authContext";
  import { Clock, Leaf, Flame } from "lucide-react"; // Nice icons for our badges
  import "./RecipeCard.css";

  export default function RecipeCard({ recipe }) {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleViewDetails = (e) => {
      e.preventDefault(); // Stop the Link from firing if we need to redirect
      if (user) {
        navigate(`/recipe/${recipe._id}`);
      } else {
        // Redirect to login and save the current location to come back later
        navigate("/", { state: { from: `/recipe/${recipe._id}` } });
      }
    };

    return (
      <div className="recipe-card" onClick={handleViewDetails}>
        <div className="card-image-wrapper">
          <img 
            src={recipe.image || "https://via.placeholder.com/300?text=No+Image"} 
            alt={recipe.name} 
            className="recipe-card-img"
            referrerPolicy="no-referrer"
          />
          
          {/* Quick Info Badges Overlay */}
          <div className="badge-container">
            {recipe.is_veg && (
              <span className="badge badge-veg">
                <Leaf size={12} /> Veg
              </span>
            )}
            {recipe.is_spicy && (
              <span className="badge badge-spicy">
                <Flame size={12} /> Spicy
              </span>
            )}
            {recipe.prep_time <= 15 && (
              <span className="badge badge-quick">
                <Clock size={12} /> {recipe.prep_time}m
              </span>
            )}
          </div>
        </div>

        <div className="card-info">
          <h3>{recipe.name}</h3>
          <p className="ingredients-count">{recipe.ingredients.length} Ingredients</p>
          
          <button className="view-btn">
            {user ? "View Details" : "Login to View"}
          </button>
        </div>
      </div>
    );
  }
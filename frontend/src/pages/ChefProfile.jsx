import React, { useState, useContext } from "react";
import { AuthContext } from "../context/authContext";
import { PlusCircle, Utensils, Users, Award, Edit3 } from "lucide-react";
import "./ChefProfile.css";

export default function ChefProfile() {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("my-recipes");

  // Mock data - in a real app, fetch this from /api/user/recipes
  const myRecipes = [
    { id: 1, name: "Spicy Garlic Ramen", views: 1200, rating: 4.8 },
    { id: 2, name: "Vegan Tacos", views: 850, rating: 4.5 },
  ];

  return (
    <div className="profile-container">
      {/* 1. Header Section */}
      <header className="profile-header">
        <div className="profile-info">
          <div className="avatar-wrapper">
            <img src={user?.avatar || "/default-chef.png"} alt="Chef" className="profile-avatar" />
            <div className="badge"><Award size={16} /></div>
          </div>
          <div className="profile-details">
            <h1>Chef {user?.name || "Guest User"}</h1>
            <p className="bio">Exploring flavors and sharing healthy recipes. 🌿</p>
            <div className="stats-bar">
              <span><strong>{myRecipes.length}</strong> Recipes</span>
              <span><strong>1.2k</strong> Followers</span>
              <span><strong>4.5k</strong> Likes</span>
            </div>
          </div>
        </div>
        <button className="edit-profile-btn"><Edit3 size={18} /> Edit Profile</button>
      </header>

      {/* 2. Action Bar */}
      <div className="action-bar">
        <button className="create-btn" onClick={() => window.location.href='/create-recipe'}>
          <PlusCircle size={20} /> Create New Recipe
        </button>
      </div>

      {/* 3. Tabs Navigation */}
      <nav className="profile-tabs">
        <button 
          className={activeTab === "my-recipes" ? "active" : ""} 
          onClick={() => setActiveTab("my-recipes")}
        >
          My Recipes
        </button>
        <button 
          className={activeTab === "saved" ? "active" : ""} 
          onClick={() => setActiveTab("saved")}
        >
          Saved Collection
        </button>
      </nav>

      {/* 4. Recipe Grid */}
      <section className="recipe-grid">
        {myRecipes.map((recipe) => (
          <div key={recipe.id} className="recipe-item-card">
            <div className="recipe-thumb">🍳</div>
            <div className="recipe-item-info">
              <h4>{recipe.name}</h4>
              <div className="recipe-item-stats">
                <span>⭐ {recipe.rating}</span>
                <span>👁️ {recipe.views}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
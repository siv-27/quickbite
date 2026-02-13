import React, { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, Image as ImageIcon, Clock, Users, Utensils, Flame, Leaf } from "lucide-react";
import "./CreateRecipe.css";

export default function CreateRecipe() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    prepTime: "",
    servings: "",
    difficulty: "Easy",
    imageUrl: "",
    ingredients: [""],
    instructions: [""], // We will map this to 'steps' on submit
    isVeg: false,
    isSpicy: false
  });

  const [loading, setLoading] = useState(false);

  const handleDynamicChange = (type, index, value) => {
    const list = [...formData[type]];
    list[index] = value;
    setFormData({ ...formData, [type]: list });
  };

  const addField = (type) => {
    setFormData({ ...formData, [type]: [...formData[type], ""] });
  };

  const removeField = (type, index) => {
    const list = [...formData[type]];
    list.splice(index, 1);
    setFormData({ ...formData, [type]: list });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // MAPPING DATA TO MATCH YOUR BACKEND SCHEMA
    const payload = {
      name: formData.name,
      ingredients: formData.ingredients,
      steps: formData.instructions, // Backend expects 'steps'
      prepTime: Number(formData.prepTime),
      difficulty: formData.difficulty,
      servings: Number(formData.servings),
      image: formData.imageUrl,     // Backend expects 'image'
      isVeg: formData.isVeg,
      isSpicy: formData.isSpicy
    };

    try {
      await api.post("/recipes", payload, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      alert("Recipe shared successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Error uploading recipe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-recipe-container">
      <header className="create-header">
        <h1>Share Your Recipe</h1>
        <p>Your creation will be available for other chefs to discover.</p>
      </header>

      <form className="create-form" onSubmit={handleSubmit}>
        {/* Basic Info Section */}
        <section className="form-section">
          <div className="input-group">
            <label>Recipe Title</label>
            <input
              type="text"
              placeholder="e.g. Egg Bhurji"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="row">
            <div className="input-group">
              <label><Clock size={16} /> Prep (mins)</label>
              <input
                type="number"
                required
                value={formData.prepTime}
                onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label><Users size={16} /> Servings</label>
              <input
                type="number"
                required
                value={formData.servings}
                onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label><Utensils size={16} /> Difficulty</label>
              <select 
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
        </section>

        {/* Badges / Toggles Section */}
        <section className="form-section">
          <div className="toggle-row">
            <label className={`toggle-pill ${formData.isVeg ? 'active-veg' : ''}`}>
              <input 
                type="checkbox" 
                checked={formData.isVeg} 
                onChange={(e) => setFormData({...formData, isVeg: e.target.checked})} 
              />
              <Leaf size={16} /> Vegetarian
            </label>
            <label className={`toggle-pill ${formData.isSpicy ? 'active-spicy' : ''}`}>
              <input 
                type="checkbox" 
                checked={formData.isSpicy} 
                onChange={(e) => setFormData({...formData, isSpicy: e.target.checked})} 
              />
              <Flame size={16} /> Spicy
            </label>
          </div>
        </section>

        {/* Image Section */}
        <section className="form-section">
          <label><ImageIcon size={16} /> Image URL</label>
          <input
            type="url"
            placeholder="Paste image link..."
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          />
        </section>

        {/* Ingredients Section */}
        <section className="form-section">
          <h3>Ingredients</h3>
          {formData.ingredients.map((ing, idx) => (
            <div key={idx} className="dynamic-input">
              <input
                placeholder={`Ingredient #${idx + 1}`}
                value={ing}
                onChange={(e) => handleDynamicChange("ingredients", idx, e.target.value)}
                required
              />
              {formData.ingredients.length > 1 && (
                <button type="button" onClick={() => removeField("ingredients", idx)} className="remove-field">
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-field-btn" onClick={() => addField("ingredients")}>
            <Plus size={16} /> Add Ingredient
          </button>
        </section>

        {/* Instructions Section */}
        <section className="form-section">
          <h3>Steps</h3>
          {formData.instructions.map((step, idx) => (
            <div key={idx} className="dynamic-input">
              <span className="step-number">{idx + 1}</span>
              <textarea
                placeholder="Step description..."
                value={step}
                onChange={(e) => handleDynamicChange("instructions", idx, e.target.value)}
                required
              />
              {formData.instructions.length > 1 && (
                <button type="button" onClick={() => removeField("instructions", idx)} className="remove-field">
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          ))}
          <button type="button" className="add-field-btn" onClick={() => addField("instructions")}>
            <Plus size={16} /> Add Step
          </button>
        </section>

        <button type="submit" className="submit-recipe-btn" disabled={loading}>
          {loading ? "Publishing..." : "Publish Recipe"}
        </button>
      </form>
    </div>
  );
}
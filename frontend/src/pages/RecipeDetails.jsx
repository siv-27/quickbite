import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/authContext";
import { ArrowLeft, Clock, Users, Flame, Bookmark } from "lucide-react";
import "./RecipeDetails.css";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  // 🔥 ADD YOUR WEBM FILES HERE
  const videos = [
    "/bro.webm",
    "/Food.webm",
    "/Lemon.webm",
    "/pear.webm",
    "/Cooking.webm",
  ];

  useEffect(() => {
    api.get(`/recipes/${id}`)
      .then((res) => {
        setRecipe(res.data);
        setCurrentStep(0);
      })
      .catch((err) => console.error("Could not fetch recipe", err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    if (!user || !user.token) {
      alert("Please log in to save recipes!");
      return;
    }

    try {
      await api.post(
        "/user/save-recipe",
        { recipeId: recipe._id },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      alert("✅ Recipe saved successfully!");
    } catch {
      alert("❌ Recipe already saved.");
    }
  };

  if (loading)
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Simmering the details...</p>
      </div>
    );

  if (!recipe)
    return (
      <div className="error-container">
        <h2>🍳 Recipe not found</h2>
        <button onClick={() => navigate("/explore")}>
          Back to Explore
        </button>
      </div>
    );

  return (
    <div className="recipe-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="recipe-card">
        <div className="recipe-header">
          <h1>{recipe.name}</h1>
          {user && (
            <button className="save-btn" onClick={handleSave}>
              <Bookmark size={18} /> Save
            </button>
          )}
        </div>

        {/* META */}
        <div className="recipe-meta">
          <div className="meta-tag">
            <Clock size={16} /> {recipe.prepTime || 15} mins
          </div>
          <div className="meta-tag">
            <Users size={16} /> {recipe.servings || 2} Servings
          </div>
          <div className={`meta-tag difficulty ${recipe.difficulty?.toLowerCase() || "easy"}`}>
            <Flame size={16} /> {recipe.difficulty || "Easy"}
          </div>
        </div>

        <hr className="divider" />

        <div className="recipe-content">
          {/* INGREDIENTS */}
          <section className="ingredients-section">
            <h3>🧾 Ingredients</h3>
            <ul className="ing-list">
              {recipe.ingredients.map((ing, index) => (
                <li key={index} className="ing-item">
                  {ing}
                </li>
              ))}
            </ul>
          </section>

          {/* 🎬 ANIMATED INSTRUCTIONS */}
          <section className="animated-instructions">
            <h3>👨‍🍳 Instructions</h3>

            <div className="instruction-wrapper">

              {/* LEFT VIDEO */}
              <div className="instruction-gif">
                <video
                  key={currentStep} 
                  src={videos[currentStep % videos.length]}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>

              {/* RIGHT TEXT */}
              <div className="instruction-text">
                <p className="step-line">
                  <strong>Step {currentStep + 1}:</strong>{" "}
                  {recipe.steps[currentStep]}
                </p>

                <button
                  className="next-step-btn"
                  onClick={() =>
                    setCurrentStep((prev) =>
                      prev < recipe.steps.length - 1 ? prev + 1 : 0
                    )
                  }
                >
                  Next →
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

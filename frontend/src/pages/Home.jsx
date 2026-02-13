import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { ChefHat, Zap, Users, Search } from "lucide-react";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const features = [
    {
      icon: ChefHat,
      title: "Ingredient-Based Recipes",
      description:
        "Enter ingredients you have and get instant recipe suggestions",
    },
    {
      icon: Zap,
      title: "Smart Flavour Pairing",
      description:
        "Discover complementary flavours that enhance your dishes",
    },
    {
      icon: Search,
      title: "Explore Recipes",
      description:
        "Browse trending, popular and community-created recipes",
    },
    {
      icon: Users,
      title: "Save & Share",
      description:
        "Bookmark your favorites and share with food lovers",
    },
  ];

  return (
    <div className="home-container">

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Cook Smarter with <span className="brand">QuickBite</span>
          </h1>

          <p className="hero-subtitle">
            Discover recipes, generate meals from ingredients you have,
            and unlock intelligent flavour pairings.
          </p>

          <div className="hero-buttons">
            {user ? (
              <>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/dashboard")}
                >
                  Find Recipes
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate("/explore")}
                >
                  Explore
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/login")}
                >
                  Get Started
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate("/register")}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-emoji">🥪</div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="features">
        <h2>Why Choose QuickBite?</h2>
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <Icon size={28} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="highlight">
        <h2>How It Works</h2>

        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Enter Ingredients</h3>
            <p>Tell QuickBite what’s in your kitchen</p>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <h3>Get Recipe Matches</h3>
            <p>We find the best recipes instantly</p>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <h3>Discover Flavour Pairings</h3>
            <p>Enhance your dish with smart flavour combinations</p>
          </div>
        </div>
      </section>

      {/* ===== FLAVOUR PAIRING SECTION ===== */}
      <section className="pairing-section">
        <h2>🍋 Smart Flavour Pairing</h2>

        <p>
          Not sure what goes well together? QuickBite suggests flavour
          combinations that elevate your cooking experience.
        </p>

        <div className="pairing-examples">
          <span>Tomato + Basil</span>
          <span>Chocolate + Orange</span>
          <span>Chicken + Lemon</span>
          <span>Strawberry + Mint</span>
        </div>
      </section>

    </div>
  );
}

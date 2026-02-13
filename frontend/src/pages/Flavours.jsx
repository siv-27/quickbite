import { useState } from "react";
import api from "../api/axios";
import "./Flavours.css";

export default function FlavourGenerator() {
  const [ingredient, setIngredient] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    try {
      setError("");
      const res = await api.post("/flavours/match", { ingredient });
      setResult(res.data);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setResult(null);
      setError("No flavour combinations found");
    }
  };

  return (
    <>
       <div className="global-floating-icons">
      <span>🥕</span>
      <span>🌶️</span>
      <span>🍅</span>
      <span>🥦</span>
      <span>🧄</span>
      <span>🧅</span>
      <span>🌽</span>
      <span>🍄</span>
    </div>
    <div className="flavour-container">

      <div className="flavour-card-wrapper">
        <h2 className="flavour-title">🍳 Flavour Pairing Generator</h2>
        <p className="subtitle">
          Enter an ingredient to discover perfect flavour combinations
        </p>

        <div className="flavour-input">
          <textarea
            rows="2"
            placeholder="Enter main ingredient (e.g. chicken)"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
          />

          <button className="generate-btn" onClick={handleSearch}>
            Generate Flavours
          </button>
        </div>

        {error && <p className="flavour-error">{error}</p>}

        {result && (
          <div className="flavour-results">
            <h3 className="results-title">
              Best pairings for <span>{result.baseIngredient}</span>
            </h3>

            <div className="pairs-wrapper">
              {result.pairs.map((p, i) => (
                <div key={i} className="flavour-pair">
                  <strong className="ingredients">
                    {p.ingredients.join(" + ")}
                  </strong>
                  <p className="recipe">{p.recipe}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}

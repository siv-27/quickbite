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
    } catch {
      setResult(null);
      setError("No flavour combinations found");
    }
  };

  return (
    <div className="flavour-container">
      <div className="flavour-card-wrapper">
        <h2>🍳 Flavour Pairing Generator</h2>
        <p className="subtitle">
          Enter an ingredient to discover perfect flavour combinations
        </p>

        <div className="flavour-input">
          <textarea
          rows="3"
            placeholder="Enter main ingredient (e.g. chicken)"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
          />

          <button onClick={handleSearch}>Generate Flavours</button>
        </div>

        {error && <p className="flavour-error">{error}</p>}

        {result && (
          <div className="flavour-results">
            <h3>Best pairings for {result.baseIngredient}</h3>

            {result.pairs.map((p, i) => (
              <div key={i} className="flavour-pair">
                <strong>{p.ingredients.join(" + ")}</strong>
                <p>{p.recipe}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


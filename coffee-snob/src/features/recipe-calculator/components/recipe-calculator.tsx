"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BREW_RATIOS,
  calculateCoffeeGrams,
  type BrewRatio,
} from "../lib/recipe";

const WATER_PRESETS = [250, 350, 500, 750];

const RATIO_DETAILS: Record<BrewRatio, string> = {
  15: "Full-bodied",
  16: "Balanced",
  17: "Light",
};

export default function RecipeCalculator() {
  const [waterAmount, setWaterAmount] = useState("350");
  const [ratio, setRatio] = useState<BrewRatio>(16);

  const waterMilliliters = Number(waterAmount);
  const coffeeGrams = calculateCoffeeGrams(waterMilliliters, ratio);
  const isWaterValid = coffeeGrams !== null;

  return (
    <main className="page-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Coffee Snob home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <path
                d="M11 15h18v11a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8V15Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M29 18h2a5 5 0 0 1 0 10h-3M15 8c2 2 2 3 0 5m7-7c2 2 2 4 0 6m7-4c2 2 2 3 0 5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </span>
          <span className="brand-name">
            coffee<span>snob</span>
          </span>
        </Link>
        <span className="header-note">A better cup, by the numbers.</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">YOUR DAILY BREW, DIALED IN</p>
        <h1 id="page-title">
          Good coffee starts
          <br />
          <span>with a little balance.</span>
        </h1>
        <p className="intro-copy">
          Tell us how much water you have. We’ll work out the coffee.
        </p>
      </section>

      <section className="calculator-card" aria-labelledby="calculator-title">
        <div className="card-heading">
          <div>
            <p className="eyebrow">THE BREW BUILDER</p>
            <h2 id="calculator-title">Find your recipe</h2>
          </div>
          <span className="live-indicator">
            <span aria-hidden="true" />
            Updates live
          </span>
        </div>

        <div className="calculator-grid">
          <div className="controls">
            <div className="water-heading">
              <label htmlFor="water-amount">How much water?</label>
              <div className="water-input-wrap">
                <input
                  id="water-amount"
                  type="number"
                  min="100"
                  max="1000"
                  step="10"
                  inputMode="numeric"
                  value={waterAmount}
                  onChange={(event) => setWaterAmount(event.target.value)}
                  aria-describedby={
                    isWaterValid ? "water-help" : "water-help water-error"
                  }
                />
                <span>ml</span>
              </div>
            </div>
            <p className="field-help" id="water-help">
              Most mugs hold around 350 ml.
            </p>
            {!isWaterValid && (
              <p className="field-error" id="water-error" role="status">
                Enter an amount between 100 and 1,000 ml.
              </p>
            )}

            <div className="preset-list" aria-label="Common water amounts">
              {WATER_PRESETS.map((amount) => (
                <button
                  className={
                    waterAmount === String(amount)
                      ? "preset-button selected"
                      : "preset-button"
                  }
                  key={amount}
                  type="button"
                  onClick={() => setWaterAmount(String(amount))}
                  aria-pressed={waterAmount === String(amount)}
                >
                  {amount} ml
                </button>
              ))}
            </div>

            <input
              className="water-slider"
              type="range"
              min="100"
              max="1000"
              step="10"
              value={isWaterValid ? waterMilliliters : 100}
              onChange={(event) => setWaterAmount(event.target.value)}
              aria-label="Adjust water amount"
            />

            <fieldset className="ratio-fieldset">
              <legend>Choose your brew ratio</legend>
              <div className="ratio-options">
                {BREW_RATIOS.map((brewRatio) => (
                  <label
                    className={
                      ratio === brewRatio
                        ? "ratio-option selected"
                        : "ratio-option"
                    }
                    key={brewRatio}
                  >
                    <input
                      type="radio"
                      name="brew-ratio"
                      value={brewRatio}
                      checked={ratio === brewRatio}
                      onChange={() => setRatio(brewRatio)}
                    />
                    <span className="ratio-value">1:{brewRatio}</span>
                    <span className="ratio-description">
                      {RATIO_DETAILS[brewRatio]}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <section className="recipe-result" aria-live="polite">
            <div className="result-topline">
              <span className="result-icon" aria-hidden="true">
                ✳
              </span>
              <span>Your recipe</span>
            </div>
            <p className="result-label">COFFEE TO GRIND</p>
            <p className="result-amount">
              {coffeeGrams === null ? "—" : coffeeGrams.toFixed(1)}
              <span>g</span>
            </p>
            <div className="result-divider" />
            <dl className="recipe-summary">
              <div>
                <dt>Water</dt>
                <dd>{isWaterValid ? `${waterMilliliters} ml` : "—"}</dd>
              </div>
              <div>
                <dt>Brew ratio</dt>
                <dd>1:{ratio}</dd>
              </div>
            </dl>
            <p className="result-tip">
              {isWaterValid
                ? `A ${RATIO_DETAILS[ratio].toLowerCase()} cup is on its way.`
                : "Adjust your water amount to see the recipe."}
            </p>
          </section>
        </div>
      </section>

      <footer className="page-footer">
        <span className="footer-bean" aria-hidden="true">
          ✳
        </span>
        <p>
          A <strong>1:{ratio}</strong> ratio means one part coffee to {ratio} parts
          water. Adjust to taste, then enjoy the ritual.
        </p>
      </footer>
    </main>
  );
}

import { useState } from "react";
import DishHeader from "./DishHeader";
import RecipeCard from "./RecipeCard";
import HeritageCard from "./HeritageCard";
import ConfidenceChart from "./ConfidenceChart";
import { DOT_STYLES } from "../utils/theme";

export default function ResultPanel({ result, onTryAnother }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const { recipe } = result;
    const lines = [];
    lines.push(`${result.dish_name.english} (${result.dish_name.arabic})\n`);
    lines.push("Ingredients:");
    recipe.ingredients.forEach((ing) => {
      lines.push(`  ${ing.quantity} ${ing.name_english}`);
    });
    lines.push("\nMethod:");
    recipe.steps.forEach((step) => {
      lines.push(`  ${step.step_number}. ${step.instruction}`);
    });
    navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-8">
      <div className="flex gap-5 justify-center py-2.5 px-6 mb-5 bg-bg-alt/80 border border-border-light rounded-full w-fit mx-auto">
        {["confirmed", "inferred", "speculative"].map((level) => (
          <div key={level} className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
            <span className={`w-2 h-2 rounded-full ${DOT_STYLES[level]}`} aria-hidden="true" />
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </div>
        ))}
      </div>

      <div className="animate-fade-in">
        <DishHeader result={result} />
      </div>

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-border" />
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-terracotta/30" fill="none" stroke="currentColor" strokeWidth="0.75" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" />
          <rect x="4" y="4" width="16" height="16" transform="rotate(45 12 12)" />
        </svg>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
        <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
          <RecipeCard result={result} />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
          <HeritageCard result={result} />
        </div>
      </div>

      <div className="animate-fade-in mt-7" style={{ animationDelay: "400ms" }}>
        <ConfidenceChart result={result} />
      </div>

      <div className="flex gap-3 justify-center mt-12 mb-16">
        <button
          type="button"
          onClick={onTryAnother}
          className="px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta-dark hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
        >
          Try Another
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="px-7 py-3 bg-terracotta-dark text-white rounded-xl font-sans text-sm font-medium shadow-btn-sm hover:bg-terracotta-darker hover:shadow-btn-sm-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
        >
          {copied ? "Copied!" : "Copy Recipe"}
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import DishHeader from "./DishHeader";
import RecipeCard from "./RecipeCard";
import HeritageCard from "./HeritageCard";
import ConfidenceChart from "./ConfidenceChart";

const DOT_STYLES = {
  confirmed: "bg-confirmed shadow-[0_0_0_2px_var(--color-confirmed-bg)]",
  inferred: "bg-inferred shadow-[0_0_0_2px_var(--color-inferred-bg)]",
  speculative: "bg-speculative shadow-[0_0_0_2px_var(--color-speculative-bg)]",
};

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
      {/* Confidence legend */}
      <div className="flex gap-5 justify-center py-3 my-3">
        {["confirmed", "inferred", "speculative"].map((level) => (
          <div key={level} className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
            <span className={`w-2 h-2 rounded-full ${DOT_STYLES[level]}`} />
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </div>
        ))}
      </div>

      {/* Result sections with staggered fade-in */}
      <div className="space-y-6">
        <div className="animate-fade-in" style={{ animationDelay: "0ms" }}>
          <DishHeader result={result} />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
          <RecipeCard result={result} />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
          <HeritageCard result={result} />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: "450ms" }}>
          <ConfidenceChart result={result} />
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex gap-3 justify-center mt-10 mb-16">
        <button
          type="button"
          onClick={onTryAnother}
          className="px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta hover:text-terracotta transition-all duration-200 cursor-pointer"
        >
          Try Another
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="px-7 py-3 bg-terracotta text-white rounded-xl font-sans text-sm font-medium hover:bg-terracotta-dark transition-all duration-200 cursor-pointer"
        >
          {copied ? "Copied!" : "Copy Recipe"}
        </button>
      </div>
    </div>
  );
}

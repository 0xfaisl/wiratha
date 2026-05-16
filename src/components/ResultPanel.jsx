import { useState } from "react";
import DishHeader from "./DishHeader";
import ParsedInput from "./ParsedInput";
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
      <div role="group" aria-label="Confidence level legend" className="flex gap-4 justify-center py-2 px-5 bg-surface border border-border rounded-full w-fit mx-auto mb-7">
        {["confirmed", "inferred", "speculative"].map((level) => (
          <div key={level} className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
            <span className={`w-[7px] h-[7px] rounded-full ${DOT_STYLES[level]}`} aria-hidden="true" />
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </div>
        ))}
      </div>

      <div className="animate-fade-in">
        <DishHeader result={result} />
      </div>

      <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
        <ParsedInput parsedInput={result.parsed_input} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start mt-7">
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

      <footer className="flex gap-3 justify-center mt-10 pt-7 border-t border-border">
        <button
          type="button"
          onClick={onTryAnother}
          className="px-6 py-3 border border-border rounded-[10px] bg-surface text-text-secondary font-sans text-[13px] font-medium min-h-[44px] hover:border-terracotta hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 transition-[border-color,color] duration-200 cursor-pointer"
        >
          Try Another
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="px-6 py-3 bg-terracotta-dark text-white rounded-[10px] font-sans text-[13px] font-medium min-h-[44px] shadow-btn-sm hover:bg-terracotta-darker hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-[background-color,transform] duration-200 cursor-pointer"
        >
          {copied ? "Copied!" : "Copy Recipe"}
        </button>
      </footer>

      <p className="text-center mt-5 mb-12 font-mono text-[10px] tracking-[2px] uppercase text-text-muted" aria-hidden="true">
        Preserved by WIRATHA · May 2026
      </p>
    </div>
  );
}

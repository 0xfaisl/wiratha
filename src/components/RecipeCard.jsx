import ConfidenceTag from "./ConfidenceTag";
import Tooltip from "./Tooltip";
import { DOT_STYLES } from "../utils/theme";

export default function RecipeCard({ result }) {
  const { recipe } = result;
  const { servings, prep_time, cook_time, ingredients, steps } = recipe;

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-warm">
      <div className="flex items-baseline gap-3">
        <h2 className="font-display text-xl font-semibold text-text">
          Reconstructed Recipe
        </h2>
        <span className="font-arabic text-sm text-text-muted" lang="ar">الوصفة</span>
      </div>

      <div className="flex items-center gap-3 mt-2 font-mono text-xs text-text-muted">
        <span>Serves {servings}</span>
        <span className="text-border">|</span>
        <span>Prep: {prep_time}</span>
        <span className="text-border">|</span>
        <span>Cook: {cook_time}</span>
      </div>

      <div className="flex items-center gap-3 mt-6 mb-3">
        <p className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta-dark">
          Ingredients
        </p>
        <span className="font-arabic text-xs text-terracotta/50" lang="ar">المكونات</span>
        <div className="flex-1 h-px bg-border-light" />
      </div>

      <ul className="space-y-1.5">
        {ingredients.map((ingredient, i) => (
          <li key={i} className="border-b border-border-light/60 last:border-b-0">
            <Tooltip text={ingredient.reasoning}>
              <div className="flex items-start gap-2.5 py-1.5">
                <span
                  className={`flex-none w-2 h-2 rounded-full mt-1.5 ${DOT_STYLES[ingredient.confidence] || ""}`}
                  aria-label={ingredient.confidence}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] font-medium text-text">
                      {ingredient.name_english}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted whitespace-nowrap flex-none">
                      {ingredient.quantity}
                    </span>
                  </div>
                </div>
              </div>
            </Tooltip>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 mt-6 mb-3">
        <p className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta-dark">
          Method
        </p>
        <span className="font-arabic text-xs text-terracotta/50" lang="ar">الطريقة</span>
        <div className="flex-1 h-px bg-border-light" />
      </div>

      <ol className="space-y-4">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 items-start">
            <span className="flex-none w-7 h-7 rounded-full bg-terracotta/[0.07] flex items-center justify-center font-display text-sm font-semibold text-terracotta mt-0.5">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-text-secondary leading-relaxed">
                {step.instruction}
              </p>
              <div className="mt-1">
                <ConfidenceTag level={step.confidence} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

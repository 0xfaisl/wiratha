import ConfidenceTag from "./ConfidenceTag";
import Tooltip from "./Tooltip";
import { DOT_STYLES } from "../utils/theme";

export default function RecipeCard({ result }) {
  const { recipe } = result;
  const { servings, prep_time, cook_time, ingredients, steps } = recipe;

  return (
    <article className="bg-surface border border-border rounded-[14px] p-7">
      <div className="flex items-baseline gap-2.5">
        <h2 className="font-display text-xl font-semibold text-text">Reconstructed Recipe</h2>
        <span className="font-arabic text-sm text-text-muted" lang="ar">الوصفة</span>
      </div>

      <div className="flex items-center gap-3 mt-1.5 font-mono text-[11px] text-text-muted">
        <span>Serves {servings}</span>
        <span className="text-border">|</span>
        <span>Prep: {prep_time}</span>
        <span className="text-border">|</span>
        <span>Cook: {cook_time}</span>
      </div>

      <div className="flex items-center gap-2.5 mt-5 mb-3.5">
        <span className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta-dark">Ingredients</span>
        <span className="font-arabic text-[11px] text-terracotta/50" lang="ar">المكونات</span>
        <div className="flex-1 h-px bg-border" aria-hidden="true" />
      </div>

      <ul className="space-y-0" aria-label="Ingredients with confidence levels">
        {ingredients.map((ingredient, i) => (
          <li key={i} className="border-b border-border-subtle last:border-b-0">
            <Tooltip text={ingredient.reasoning}>
              <div className="flex items-center gap-2.5 py-2">
                <span
                  className={`flex-none w-[7px] h-[7px] rounded-full ${DOT_STYLES[ingredient.confidence] || ""}`}
                  aria-label={ingredient.confidence}
                />
                <span className="flex-1 min-w-0 text-[13px] font-medium text-text">{ingredient.name_english}</span>
                <span className="font-mono text-[11px] text-text-muted whitespace-nowrap flex-none">{ingredient.quantity}</span>
              </div>
            </Tooltip>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2.5 mt-5 mb-3.5">
        <span className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta-dark">Method</span>
        <span className="font-arabic text-[11px] text-terracotta/50" lang="ar">الطريقة</span>
        <div className="flex-1 h-px bg-border" aria-hidden="true" />
      </div>

      <ol className="space-y-3" aria-label="Cooking method with confidence levels">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 items-start">
            <span className="flex-none w-[26px] h-[26px] rounded-full bg-terracotta/[0.08] flex items-center justify-center font-display text-[13px] font-semibold text-terracotta mt-0.5" aria-hidden="true">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-text-secondary leading-relaxed">{step.instruction}</p>
              <div className="mt-1.5">
                <ConfidenceTag level={step.confidence} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}

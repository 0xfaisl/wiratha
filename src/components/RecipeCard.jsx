import ConfidenceTag from "./ConfidenceTag";
import Tooltip from "./Tooltip";

const DOT_STYLES = {
  confirmed: "bg-confirmed shadow-[0_0_0_2px_var(--color-confirmed-bg)]",
  inferred: "bg-inferred shadow-[0_0_0_2px_var(--color-inferred-bg)]",
  speculative: "bg-speculative shadow-[0_0_0_2px_var(--color-speculative-bg)]",
};

export default function RecipeCard({ result }) {
  const { recipe } = result;
  const { servings, prep_time, cook_time, ingredients, steps } = recipe;

  return (
    <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm">
      <h2 className="font-display text-[22px] font-semibold text-text">
        Reconstructed Recipe
      </h2>

      <div className="flex items-center gap-4 mt-2 font-mono text-xs text-text-muted">
        <span>Serves {servings}</span>
        <span className="text-border">|</span>
        <span>Prep: {prep_time}</span>
        <span className="text-border">|</span>
        <span>Cook: {cook_time}</span>
      </div>

      <p className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta mt-6 mb-3">
        Ingredients
      </p>

      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
        {ingredients.map((ingredient, i) => (
          <Tooltip key={i} text={ingredient.reasoning}>
            <div className="flex items-center gap-2.5">
              <span
                className={`flex-none w-2 h-2 rounded-full ${DOT_STYLES[ingredient.confidence] || ""}`}
              />
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-medium text-text leading-tight">
                  {ingredient.name_english}
                </span>
                <span
                  className="font-arabic text-[13px] text-text-muted leading-tight"
                  dir="rtl"
                >
                  {ingredient.name_arabic}
                </span>
              </div>
              <span className="font-mono text-xs text-text-muted ml-auto whitespace-nowrap">
                {ingredient.quantity}
              </span>
            </div>
          </Tooltip>
        ))}
      </div>

      <div className="najdi-divider" />

      <p className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta mb-4">
        Method
      </p>

      <ol className="space-y-5">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-4">
            <span className="font-display text-xl font-semibold text-terracotta flex-none w-7">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] text-text-secondary leading-relaxed">
                {step.instruction}
              </p>
              <div className="mt-1.5">
                <ConfidenceTag level={step.confidence} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

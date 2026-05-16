import { useEffect } from "react";

export default function RevealPanel({ result, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const { dish_name, confidence_scores, recipe } = result;

  const confirmed = recipe.ingredients.filter((i) => i.confidence === "confirmed").length +
    recipe.steps.filter((s) => s.confidence === "confirmed").length;
  const inferred = recipe.ingredients.filter((i) => i.confidence === "inferred").length +
    recipe.steps.filter((s) => s.confidence === "inferred").length;
  const speculative = recipe.ingredients.filter((i) => i.confidence === "speculative").length +
    recipe.steps.filter((s) => s.confidence === "speculative").length;

  const avg = Math.round(
    (confidence_scores.ingredients + confidence_scores.technique +
     confidence_scores.spicing + confidence_scores.timing +
     confidence_scores.cultural_context) / 5
  );

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-fade-in">
      <svg className="w-14 h-14 mb-7 opacity-50" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <polygon points="28,4 40,16 28,28 16,16" stroke="currentColor" strokeWidth="1.2" className="text-terracotta" />
        <polygon points="28,28 40,40 28,52 16,40" stroke="currentColor" strokeWidth="1.2" className="text-terracotta" />
        <line x1="4" y1="16" x2="16" y2="16" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
        <line x1="40" y1="16" x2="52" y2="16" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
        <line x1="4" y1="40" x2="16" y2="40" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
        <line x1="40" y1="40" x2="52" y2="40" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
      </svg>

      <h2 className="font-arabic text-[36px] font-bold text-clay-deep" lang="ar" dir="rtl">{dish_name.arabic}</h2>
      <p className="font-display text-[17px] text-text-secondary font-medium mt-1">{dish_name.english}</p>

      <div className="confidence-band mt-8 w-full max-w-[400px]" role="img" aria-label={`Confidence: ${confirmed} confirmed, ${inferred} inferred, ${speculative} speculative`}>
        <div className="conf-segment bg-confirmed-bg text-confirmed-text border-r border-confirmed-border" style={{ flex: confirmed || 1 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-confirmed flex-shrink-0" aria-hidden="true" />
          {confirmed} confirmed
        </div>
        <div className="conf-segment bg-inferred-bg text-inferred-text border-r border-inferred-border" style={{ flex: inferred || 1 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-inferred flex-shrink-0" aria-hidden="true" />
          {inferred} inferred
        </div>
        <div className="conf-segment bg-speculative-bg text-speculative-text" style={{ flex: speculative || 1 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-speculative flex-shrink-0" aria-hidden="true" />
          {speculative} speculative
        </div>
      </div>

      <p className="mt-5 font-mono text-[12px] text-text-muted tracking-[1px]">
        Overall reconstruction: <strong className="text-terracotta-dark text-[14px]">{avg}%</strong> confidence
      </p>
    </div>
  );
}

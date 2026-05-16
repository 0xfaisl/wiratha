export default function DishHeader({ result }) {
  const { dish_name, region, summary } = result;

  return (
    <header className="bg-gradient-to-br from-surface-warm to-bg-warm border border-border-warm rounded-2xl overflow-hidden shadow-warm-lg relative">
      <div className="sadu-accent-strip" style={{ borderRadius: "16px 16px 0 0" }} aria-hidden="true" />

      <div className="p-8 pt-7">
        <h1 className="font-arabic text-[52px] font-bold text-clay-deep leading-tight" dir="rtl" lang="ar">
          {dish_name.arabic}
        </h1>
        <p className="font-display text-[22px] font-semibold text-text-secondary mt-1">
          {dish_name.english}
        </p>

        <div className="flex items-center gap-3 mt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sage-bg border border-sage-border rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
            <span className="font-mono text-xs font-medium text-sage-text">{region.name}</span>
          </div>
          {region.name_arabic && (
            <span className="font-arabic text-sm text-sage-text/70" lang="ar">{region.name_arabic}</span>
          )}
        </div>

        <p className="mt-5 text-[15px] text-text-secondary leading-relaxed max-w-[600px]">
          {summary}
        </p>

        {result.confidence_scores && (
          <div className="inline-flex items-center gap-2.5 mt-4 px-4 py-2 bg-terracotta/[0.06] border border-terracotta/15 rounded-lg">
            <span className="font-mono text-[20px] font-semibold text-terracotta-dark">
              {Math.round((result.confidence_scores.ingredients + result.confidence_scores.technique + result.confidence_scores.spicing + result.confidence_scores.timing + result.confidence_scores.cultural_context) / 5)}%
            </span>
            <span className="font-mono text-[10px] tracking-[1px] uppercase text-text-muted">Reconstructed</span>
          </div>
        )}
      </div>
    </header>
  );
}

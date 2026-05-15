export default function DishHeader({ result }) {
  const { dish_name, region, summary } = result;

  return (
    <div className="heritage-bg border border-border-warm rounded-2xl overflow-hidden shadow-warm-lg">
      <div className="sadu-border-top" style={{ borderRadius: 0 }} />

      <div className="p-8 pt-6">
        <h2 className="font-arabic text-[48px] font-bold text-clay-deep leading-tight" dir="rtl" lang="ar">
          {dish_name.arabic}
        </h2>
        <p className="font-display text-xl font-semibold text-text-secondary mt-1">
          {dish_name.english}
        </p>

        <div className="flex items-center gap-3 mt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sage/[0.12] border border-sage/25 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
            <span className="font-mono text-xs font-medium text-sage-text">{region.name}</span>
          </div>
          {region.name_arabic && (
            <span className="font-arabic text-sm text-sage-text/70" lang="ar">{region.name_arabic}</span>
          )}
        </div>

        <p className="mt-5 text-[15px] text-text-secondary leading-relaxed max-w-[640px]">
          {summary}
        </p>
      </div>
    </div>
  );
}

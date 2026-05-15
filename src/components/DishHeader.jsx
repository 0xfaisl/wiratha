export default function DishHeader({ result }) {
  const { dish_name, region, summary } = result;

  return (
    <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-clay-deep via-terracotta to-sand" />
      <div className="flex items-baseline gap-4 flex-wrap">
        <span className="font-arabic text-[34px] font-bold text-text" dir="rtl">
          {dish_name.arabic}
        </span>
        <span className="font-display text-2xl font-semibold text-text-secondary">
          {dish_name.english}
        </span>
      </div>
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-sage/[0.08] border border-sage/20 rounded-full font-mono text-xs font-medium text-sage mt-3">
        <span className="w-1.5 h-1.5 rounded-full bg-sage" />
        {region.name}
      </div>
      <p className="mt-4 text-[15px] text-text-secondary leading-relaxed">
        {summary}
      </p>
    </div>
  );
}

export default function HeritageCard({ result }) {
  const { heritage_card, region } = result;

  return (
    <aside className="border-2 border-sand rounded-none overflow-hidden" aria-labelledby="heritage-heading">
      <div className="bg-clay-deep relative pt-3.5 pb-5 px-6">
        <p className="font-mono text-[11px] tracking-[3px] uppercase text-sand-light text-center">
          Heritage Card
        </p>
        <div className="heritage-scallop-top" aria-hidden="true" />
      </div>

      <div className="bg-surface-warm px-7 py-6 pb-7">
        <h2 id="heritage-heading" className="font-arabic text-[22px] font-bold text-clay-deep" lang="ar" dir="rtl">بطاقة التراث</h2>
        <p className="font-display text-[15px] text-clay mt-0.5 mb-5">Heritage Record</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <h3 className="font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1.5 mb-2 border-b border-clay-border">
              Region of Origin
            </h3>
            <p className="text-sm text-text"><strong className="font-semibold text-clay-deep">{heritage_card.dish_origin}</strong></p>
            {region?.description && (
              <p className="text-[12px] text-text-secondary mt-1 leading-relaxed">{region.description}</p>
            )}
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1.5 mb-2 border-b border-clay-border">
              Occasions
            </h3>
            <div className="flex gap-1.5 flex-wrap">
              {heritage_card.occasions.map((occ, i) => (
                <span key={i} className="px-3 py-1 bg-sadu-red-subtle border border-sadu-red-border rounded-md text-[12px] text-clay-deep font-medium">
                  {occ}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <h3 className="font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1.5 mb-2 border-b border-clay-border">
              Cultural Context
            </h3>
            <p className="text-sm text-text leading-relaxed">{heritage_card.cultural_context}</p>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1.5 mb-2 border-b border-clay-border">
              Ingredient Provenance
            </h3>
            <ul className="list-none p-0">
              {Object.entries(heritage_card.ingredient_provenance).map(([name, origin]) => (
                <li key={name} className="py-1.5 border-b border-clay-border last:border-b-0 text-[13px]">
                  <span className="font-semibold text-clay-deep">{name}:</span>{" "}
                  <span className="text-text-secondary">{origin}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1.5 mb-2 border-b border-clay-border">
              Nutrition per Serving
            </h3>
            <div className="flex items-baseline gap-4 flex-wrap mt-2">
              <span className="font-mono text-[22px] font-semibold text-clay-deep">
                {heritage_card.nutrition_per_serving.calories}
                <span className="font-mono text-[10px] tracking-[1px] uppercase text-text-muted ml-1">kcal</span>
              </span>
              <div className="flex gap-3">
                <span className="font-mono text-[12px] text-text-secondary"><strong className="text-clay-deep font-semibold">{heritage_card.nutrition_per_serving.protein_g}g</strong> protein</span>
                <span className="font-mono text-[12px] text-text-secondary"><strong className="text-clay-deep font-semibold">{heritage_card.nutrition_per_serving.carbs_g}g</strong> carbs</span>
                <span className="font-mono text-[12px] text-text-secondary"><strong className="text-clay-deep font-semibold">{heritage_card.nutrition_per_serving.fat_g}g</strong> fat</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-clay-deep relative h-3.5" aria-hidden="true">
        <div className="heritage-scallop-bottom" />
      </div>
    </aside>
  );
}

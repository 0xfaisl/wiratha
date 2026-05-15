export default function HeritageCard({ result }) {
  const { heritage_card, region } = result;

  return (
    <div>
      <div className="sadu-border-top" />

      <div className="border-2 border-sand overflow-hidden">

        <div className="bg-clay-deep relative h-12 flex items-start justify-center pt-3">
          <span className="font-display text-[13px] tracking-[3px] uppercase text-sand-light relative z-10">
            Heritage Card
          </span>
          <div className="najdi-scallop-top absolute bottom-0 left-0 right-0" />
        </div>

        <div className="heritage-bg px-8 py-6 pb-8 relative">
          <div className="najdi-watermark" />

          <h2 className="font-arabic text-2xl font-bold text-clay-deep" lang="ar">بطاقة التراث</h2>
          <p className="font-display text-lg font-semibold text-clay mt-1">
            Heritage Record
          </p>

          <div className="sadu-divider -mx-8 my-5" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">

            <div>
              <p className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1 mb-2 border-b border-clay/15">
                Region of Origin
              </p>
              <p className="text-sm text-text">
                <strong>{heritage_card.dish_origin}</strong>
              </p>
              {region?.description && (
                <p className="text-[13px] text-text-secondary mt-1.5">{region.description}</p>
              )}
            </div>

            <div>
              <p className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1 mb-2 border-b border-clay/15">
                Occasions
              </p>
              <div className="flex gap-1.5 flex-wrap">
                {heritage_card.occasions.map((occ, i) => (
                  <span key={i} className="px-3.5 py-1 bg-sadu-red/[0.06] border border-sadu-red/[0.12] rounded-md text-[13px] text-clay-deep font-medium">
                    {occ}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-1 sm:col-span-2">
              <p className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1 mb-2 border-b border-clay/15">
                Cultural Context
              </p>
              <p className="text-sm text-text leading-relaxed">
                {heritage_card.cultural_context}
              </p>
            </div>

            <div>
              <p className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1 mb-2 border-b border-clay/15">
                Ingredient Provenance
              </p>
              {Object.entries(heritage_card.ingredient_provenance).map(([name, origin]) => (
                <div key={name} className="py-1.5 border-b border-clay/[0.08] last:border-b-0">
                  <span className="font-semibold text-[13px] text-clay-deep">{name}</span>
                  <span className="text-[13px] text-text-secondary">: {origin}</span>
                </div>
              ))}
            </div>

            <div>
              <p className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay-deep pb-1 mb-2 border-b border-clay/15">
                Nutrition per Serving
              </p>
              <div className="grid grid-cols-4 gap-1.5 mt-1">
                {[
                  { value: heritage_card.nutrition_per_serving.calories, label: "Cal" },
                  { value: `${heritage_card.nutrition_per_serving.protein_g}g`, label: "Protein" },
                  { value: `${heritage_card.nutrition_per_serving.carbs_g}g`, label: "Carbs" },
                  { value: `${heritage_card.nutrition_per_serving.fat_g}g`, label: "Fat" },
                ].map((item) => (
                  <div key={item.label} className="text-center py-2 px-1 bg-white/50 rounded-lg border border-clay/[0.12]">
                    <div className="font-mono text-base font-semibold text-clay-deep">{item.value}</div>
                    <div className="font-mono text-[9px] tracking-wide uppercase text-clay-deep mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-clay-deep relative h-5">
          <div className="absolute top-0 left-0 right-0 h-3 overflow-hidden">
            <div className="najdi-scallop-top rotate-180 h-full" style={{ transform: "scaleY(-1)" }} />
          </div>
        </div>
      </div>

      <div className="sadu-border-bottom" />
    </div>
  );
}

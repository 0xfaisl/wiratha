export default function HeritageCard({ result }) {
  const { heritage_card, region } = result;

  return (
    <div className="mt-6">
      {/* Sadu top border */}
      <div className="sadu-border-top" />

      {/* Main card - no border-radius, sharp corners */}
      <div className="border-2 border-sand overflow-hidden">

        {/* Dark header bar with title */}
        <div className="bg-clay-deep relative h-8 flex items-center justify-center">
          <span className="font-display text-[13px] tracking-[3px] uppercase text-sand relative z-10 pb-3">
            Heritage Card
          </span>
          {/* Najdi scallop at bottom edge */}
          <div className="najdi-scallop-top absolute bottom-0 left-0 right-0" />
        </div>

        {/* Card body with clay gradient */}
        <div className="heritage-bg px-8 py-6 pb-8 relative">
          {/* Najdi watermark in corner */}
          <div className="najdi-watermark" />

          {/* Arabic heading */}
          <h2 className="font-arabic text-2xl font-bold text-clay-deep">بطاقة التراث</h2>
          <p className="font-display text-lg font-semibold text-clay mt-1">
            Heritage Record
          </p>

          {/* Sadu divider - use negative margins to span full width */}
          <div className="sadu-divider -mx-8 my-5" />

          {/* 2-column grid */}
          <div className="grid grid-cols-2 gap-6 relative z-10">

            {/* Region */}
            <div>
              <label className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay pb-1 mb-2 border-b border-clay/15">
                Region of Origin
              </label>
              <p className="text-sm text-text">
                <strong>{heritage_card.dish_origin}</strong>
              </p>
              {region?.description && (
                <p className="text-[13px] text-text-secondary mt-1.5">{region.description}</p>
              )}
            </div>

            {/* Occasions */}
            <div>
              <label className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay pb-1 mb-2 border-b border-clay/15">
                Occasions
              </label>
              <div className="flex gap-1.5 flex-wrap">
                {heritage_card.occasions.map((occ, i) => (
                  <span key={i} className="px-3.5 py-1 bg-sadu-red/[0.06] border border-sadu-red/[0.12] rounded-md text-[13px] text-clay-deep font-medium">
                    {occ}
                  </span>
                ))}
              </div>
            </div>

            {/* Cultural Context - full width */}
            <div className="col-span-2">
              <label className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay pb-1 mb-2 border-b border-clay/15">
                Cultural Context
              </label>
              <p className="text-sm text-text leading-relaxed">
                {heritage_card.cultural_context}
              </p>
            </div>

            {/* Ingredient Provenance */}
            <div>
              <label className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay pb-1 mb-2 border-b border-clay/15">
                Ingredient Provenance
              </label>
              {Object.entries(heritage_card.ingredient_provenance).map(([name, origin]) => (
                <div key={name} className="py-1.5 border-b border-clay/[0.08] last:border-b-0">
                  <span className="font-semibold text-[13px] text-clay-deep">{name}</span>
                  <span className="text-[13px] text-text-secondary"> — {origin}</span>
                </div>
              ))}
            </div>

            {/* Nutrition */}
            <div>
              <label className="block font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay pb-1 mb-2 border-b border-clay/15">
                Nutrition per Serving
              </label>
              <div className="grid grid-cols-4 gap-2 mt-1">
                {[
                  { value: heritage_card.nutrition_per_serving.calories, label: "Calories" },
                  { value: `${heritage_card.nutrition_per_serving.protein_g}g`, label: "Protein" },
                  { value: `${heritage_card.nutrition_per_serving.carbs_g}g`, label: "Carbs" },
                  { value: `${heritage_card.nutrition_per_serving.fat_g}g`, label: "Fat" },
                ].map((item) => (
                  <div key={item.label} className="text-center py-2.5 px-1.5 bg-white/50 rounded-lg border border-clay/[0.12]">
                    <div className="font-display text-xl font-semibold text-clay-deep">{item.value}</div>
                    <div className="font-mono text-[10px] tracking-wider uppercase text-clay mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom pattern */}
        <div className="bg-clay-deep relative h-5">
          {/* Inverted scallop at top */}
          <div className="absolute top-0 left-0 right-0 h-3 overflow-hidden">
            <div className="najdi-scallop-top rotate-180 h-full" style={{ transform: "scaleY(-1)" }} />
          </div>
        </div>
      </div>

      {/* Sadu bottom border */}
      <div className="sadu-border-bottom" />
    </div>
  );
}

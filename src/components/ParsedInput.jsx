export default function ParsedInput({ parsedInput }) {
  if (!parsedInput) return null;

  const { confirmed_elements, inferred_elements, speculative_elements } = parsedInput;

  return (
    <section className="bg-surface border border-border rounded-[14px] p-7 mt-7" aria-label="Input analysis">
      <div className="flex items-baseline gap-2.5 mb-4">
        <h2 className="font-display text-lg font-semibold text-text">What We Found</h2>
        <span className="font-arabic text-sm text-text-muted" lang="ar">ما وجدناه</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {confirmed_elements?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-confirmed" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[2px] uppercase text-confirmed-text font-medium">
                Confirmed ({confirmed_elements.length})
              </h3>
            </div>
            <ul className="space-y-1.5">
              {confirmed_elements.map((el, i) => (
                <li key={i} className="text-[13px] text-text-secondary leading-relaxed">
                  <span className="font-medium text-text">{el.element}</span>
                  {el.original_text && (
                    <span className="block font-arabic text-[12px] text-text-muted mt-0.5" lang="ar" dir="rtl">
                      "{el.original_text}"
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {inferred_elements?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-inferred" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[2px] uppercase text-inferred-text font-medium">
                Inferred ({inferred_elements.length})
              </h3>
            </div>
            <ul className="space-y-1.5">
              {inferred_elements.map((el, i) => (
                <li key={i} className="text-[13px] text-text-secondary leading-relaxed">
                  <span className="font-medium text-text">{el.element}</span>
                  {el.reasoning && (
                    <span className="block text-[12px] text-text-muted mt-0.5">{el.reasoning}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {speculative_elements?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-speculative" aria-hidden="true" />
              <h3 className="font-mono text-[11px] tracking-[2px] uppercase text-speculative-text font-medium">
                Speculative ({speculative_elements.length})
              </h3>
            </div>
            <ul className="space-y-1.5">
              {speculative_elements.map((el, i) => (
                <li key={i} className="text-[13px] text-text-secondary leading-relaxed">
                  <span className="font-medium text-text">{el.element}</span>
                  {el.reasoning && (
                    <span className="block text-[12px] text-text-muted mt-0.5">{el.reasoning}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

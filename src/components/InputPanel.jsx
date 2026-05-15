import ExampleButton from "./ExampleButton";
import { EXAMPLES } from "../data/examples";

export default function InputPanel({ inputText, onInputChange, onReconstruct, apiKey, onApiKeyChange }) {
  const isDisabled = inputText.length < 20;

  return (
    <div className="max-w-[640px] mx-auto mt-2">
      <h2 className="font-arabic text-[36px] font-bold text-clay-deep text-center leading-tight" dir="rtl" lang="ar">
        ماذا طبخت جدتك؟
      </h2>
      <p className="text-center text-[15px] text-text-secondary mt-1.5 mb-8">
        What did your grandmother cook?
      </p>

      <p className="text-center text-sm text-text-muted leading-relaxed max-w-[480px] mx-auto mb-6">
        Describe a dish from memory. Fragmented, incomplete, in any Arabic dialect.
        We will reconstruct the full recipe and preserve its heritage.
      </p>

      <div className="rounded-xl overflow-hidden border border-border-warm shadow-warm focus-within:border-terracotta focus-within:ring-3 focus-within:ring-terracotta/10 transition-all duration-200">
        <div className="sadu-divider" style={{ borderRadius: 0 }} />
        <label htmlFor="recipe-input" className="sr-only">Describe the dish you remember</label>
        <textarea
          id="recipe-input"
          dir="rtl"
          lang="ar"
          placeholder="صفي الطبخة اللي تتذكرينها... حتى لو ما تتذكرين كل شي"
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          className="w-full min-h-[180px] p-5 bg-surface-input font-arabic text-[17px] leading-[2] text-text border-0 outline-none resize-y placeholder:text-text-muted/40 focus:bg-surface-input-focus transition-colors"
        />
        <div className="sadu-divider" style={{ borderRadius: 0 }} />
      </div>

      <div className="flex gap-2.5 justify-center flex-wrap mt-5 mb-6">
        {EXAMPLES.map((ex) => (
          <ExampleButton
            key={ex.id}
            label={ex.label_arabic}
            onSelect={() => onInputChange(ex.text)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onReconstruct}
        disabled={isDisabled}
        aria-describedby={isDisabled ? "input-hint" : undefined}
        className="w-full py-4 bg-terracotta-dark text-white rounded-xl cursor-pointer transition-all duration-200 shadow-btn hover:bg-terracotta-darker hover:shadow-btn-hover hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:shadow-none"
      >
        <span className="font-arabic text-[18px] leading-none" lang="ar">استعد الوصفة</span>
        <span className="block text-[11px] text-white/80 mt-1 font-sans tracking-[2px] uppercase">Reconstruct Recipe</span>
      </button>

      {isDisabled && (
        <p id="input-hint" className="text-[11px] text-text-muted mt-2 text-center">
          Enter at least 20 characters to begin
        </p>
      )}
    </div>
  );
}

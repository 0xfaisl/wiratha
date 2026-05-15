import ExampleButton from "./ExampleButton";
import { EXAMPLES } from "../data/examples";

export default function InputPanel({ inputText, onInputChange, onReconstruct, apiKey, onApiKeyChange }) {
  return (
    <div className="max-w-[640px] mx-auto mt-4">
      <p className="text-center text-[15px] text-text-secondary leading-relaxed max-w-[540px] mx-auto mb-8">
        Describe a dish from memory -- fragmented, incomplete, in any Arabic dialect. Our AI will reconstruct the full recipe and preserve its heritage.
      </p>

      <textarea
        dir="rtl"
        placeholder="اكتب وصف الأكلة هنا..."
        value={inputText}
        onChange={(e) => onInputChange(e.target.value)}
        className="w-full min-h-[180px] p-5 border border-border rounded-xl bg-surface font-arabic text-[17px] leading-[2] text-text shadow-warm focus:border-terracotta focus:ring-3 focus:ring-terracotta/10 outline-none transition-all duration-200 resize-y"
      />

      <div className="flex gap-2 justify-center flex-wrap mt-4 mb-5">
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
        disabled={inputText.length < 20 || !apiKey}
        className="w-full py-4 bg-terracotta text-white rounded-xl font-sans text-base font-semibold tracking-wide cursor-pointer transition-all duration-200 hover:bg-terracotta-dark hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
      >
        Reconstruct Recipe
      </button>

      <div className="border-t border-border-light mt-7 pt-5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-text-muted tracking-wider">API KEY</span>
          <input
            type="password"
            placeholder="sk-ant-api03-..."
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            className="flex-1 px-3 py-2 border border-border-light rounded-md font-mono text-xs text-text-secondary bg-bg outline-none focus:border-terracotta transition-colors"
          />
        </div>
        <p className="text-[11px] text-text-muted mt-1.5">Auto-loaded from environment if available</p>
      </div>
    </div>
  );
}

import { useState, useEffect, useMemo } from "react";
import { extractKeywords } from "../data/keywords";

const PHASES = [
  { key: "read", label: "Read", en: "Reading the description...", ar: "قراءة الوصف..." },
  { key: "extract", label: "Extract", en: "Extracting ingredients and techniques...", ar: "استخراج المكونات والتقنيات..." },
  { key: "crossref", label: "Cross-ref", en: "Cross-referencing regional knowledge...", ar: "مقارنة مع المعرفة الإقليمية..." },
  { key: "rebuild", label: "Rebuild", en: "Reconstructing the recipe...", ar: "إعادة بناء الوصفة..." },
  { key: "heritage", label: "Heritage", en: "Generating heritage card...", ar: "إنشاء بطاقة التراث..." },
];

const PHASE_TIMES = [0.5, 2.0, 5.0, 8.0, 12.0];

export default function LoadingPanel({ inputText, onShowDemo }) {
  const [activePhase, setActivePhase] = useState(-1);
  const [showFallback, setShowFallback] = useState(false);
  const [visibleItems, setVisibleItems] = useState(0);

  const keywords = useMemo(() => extractKeywords(inputText), [inputText]);
  const weaveProgress = Math.min((activePhase + 1) / PHASES.length, 1);

  useEffect(() => {
    const timers = PHASE_TIMES.map((time, i) =>
      setTimeout(() => setActivePhase(i), time * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const shouldShowKeywords = activePhase >= 1;
  useEffect(() => {
    if (!shouldShowKeywords) return;
    const startDelay = 500;
    const timers = keywords.map((_, i) =>
      setTimeout(() => setVisibleItems(i + 1), startDelay + i * 300)
    );
    return () => timers.forEach(clearTimeout);
  }, [shouldShowKeywords, keywords]);

  useEffect(() => {
    const timeout = setTimeout(() => setShowFallback(true), 20000);
    return () => clearTimeout(timeout);
  }, []);

  const currentPhase = PHASES[activePhase] || PHASES[0];

  return (
    <div className="max-w-[600px] mx-auto mt-8" role="status" aria-label="Reconstructing recipe">
      <figure className="bg-bg-alt border border-border rounded-xl p-5 mb-10" role="group" aria-labelledby="echo-label">
        <figcaption id="echo-label" className="font-mono text-[10px] tracking-[2px] uppercase text-text-muted mb-2">Original Memory</figcaption>
        <p className="font-arabic text-[15px] text-text-secondary leading-relaxed" dir="rtl" lang="ar">
          {inputText}
        </p>
      </figure>

      <div className="flex items-start mb-8 px-1" role="progressbar" aria-valuenow={Math.round(weaveProgress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Recipe reconstruction progress">
        {PHASES.map((phase, i) => (
          <div key={phase.key} className="flex flex-col items-center flex-1 relative">
            <div
              className={`phase-dot ${i < activePhase ? "phase-dot-done" : ""} ${i === activePhase ? "phase-dot-active" : ""}`}
              aria-label={`${phase.label}: ${i < activePhase ? "complete" : i === activePhase ? "in progress" : "pending"}`}
            />
            <span className={`font-mono text-[11px] tracking-[1px] uppercase mt-2.5 text-center ${i === activePhase ? "text-terracotta font-medium" : i < activePhase ? "text-confirmed-text" : "text-text-muted"}`}>
              {phase.label}
            </span>
            {i < PHASES.length - 1 && (
              <div className={`absolute top-[6px] left-1/2 right-[-50%] h-[2px] z-[1] ${i < activePhase ? "bg-confirmed" : "bg-border"}`} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <div className="text-center mb-7" aria-live="polite" aria-atomic="true">
        <p className="text-text text-[16px] font-medium">{currentPhase.en}</p>
        <p className="font-arabic text-[15px] text-text-muted mt-1" dir="rtl" lang="ar">{currentPhase.ar}</p>
      </div>

      <div className="weave-track" role="presentation" aria-hidden="true">
        <div className="weave-fill" style={{ transform: `scaleX(${weaveProgress})`, transition: "transform 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }} />
      </div>

      {keywords.length > 0 && (
        <div className="mt-7 p-5 bg-surface-extraction border border-border rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <p className="font-mono text-[11px] tracking-[2px] uppercase text-text-muted" id="extraction-heading">Elements Identified</p>
            <span className="font-mono text-[11px] text-text-muted">{visibleItems} found</span>
          </div>
          <ul className="flex flex-wrap gap-2" aria-labelledby="extraction-heading">
            {keywords.slice(0, visibleItems).map((kw, i) => (
              <li
                key={i}
                className={`extraction-item inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-md text-[13px] border ${
                  kw.confidence === "confirmed" ? "bg-confirmed-bg border-confirmed-border text-confirmed-text" :
                  kw.confidence === "inferred" ? "bg-inferred-bg border-inferred-border text-inferred-text" :
                  "bg-speculative-bg border-speculative-border text-speculative-text"
                }`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  kw.confidence === "confirmed" ? "bg-confirmed" :
                  kw.confidence === "inferred" ? "bg-inferred" : "bg-speculative"
                }`} aria-hidden="true" />
                {kw.arabic && <span lang="ar">{kw.arabic}</span>}
                {kw.english}
                <span className="sr-only">({kw.confidence})</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showFallback && (
        <div className="text-center mt-7 animate-fade-in">
          <button
            type="button"
            onClick={onShowDemo}
            className="text-[13px] text-text-muted hover:text-terracotta-dark px-4 py-2.5 min-h-[44px] rounded-lg transition-[color,background-color] duration-200 hover:bg-terracotta/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 cursor-pointer"
          >
            Taking too long? Show a demo result
          </button>
        </div>
      )}
    </div>
  );
}

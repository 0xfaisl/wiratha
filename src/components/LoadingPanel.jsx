import { useState, useEffect } from "react";

const MESSAGES = [
  { en: "Reading the description...", ar: "قراءة الوصف..." },
  { en: "Extracting ingredients and techniques...", ar: "استخراج المكونات والتقنيات..." },
  { en: "Cross-referencing regional knowledge...", ar: "مقارنة مع المعرفة الإقليمية..." },
  { en: "Reconstructing the recipe...", ar: "إعادة بناء الوصفة..." },
  { en: "Generating heritage card...", ar: "إنشاء بطاقة التراث..." },
];

export default function LoadingPanel({ inputText, onShowDemo }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((c) => {
        if (c >= MESSAGES.length) {
          clearInterval(interval);
          return c;
        }
        return c + 1;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => setShowFallback(true), 18000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="max-w-[640px] mx-auto mt-8" role="status" aria-label="Reconstructing recipe">
      <div className="bg-surface-warm border border-border-light rounded-xl p-5 mb-10">
        <p className="font-arabic text-[15px] text-text-secondary leading-relaxed" dir="rtl" lang="ar">
          {inputText}
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="animate-breathe">
          <svg viewBox="0 0 80 80" className="w-16 h-16 text-terracotta" fill="none" stroke="currentColor" strokeWidth="0.75" aria-hidden="true">
            <rect x="16" y="16" width="48" height="48" />
            <rect x="16" y="16" width="48" height="48" transform="rotate(45 40 40)" />
            <circle cx="40" cy="40" r="3" fill="currentColor" opacity="0.3" stroke="none" />
          </svg>
        </div>
      </div>

      <div className="space-y-4 text-center">
        {MESSAGES.slice(0, visibleCount).map((msg, i) => (
          <div key={i} className="animate-fade-in">
            <p className="text-text-secondary text-[15px]">{msg.en}</p>
            <p className="font-arabic text-[13px] text-text-muted mt-0.5" dir="rtl" lang="ar">{msg.ar}</p>
          </div>
        ))}
        {visibleCount > 0 && visibleCount < MESSAGES.length && (
          <div className="flex justify-center gap-1.5 pt-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-terracotta/50"
                style={{ animation: `dots 1.4s ease-in-out ${i * 0.2}s infinite` }}
              />
            ))}
          </div>
        )}
      </div>

      {showFallback && (
        <div className="text-center mt-8 animate-fade-in">
          <button
            type="button"
            onClick={onShowDemo}
            className="text-sm text-text-muted hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 rounded-lg px-4 py-2 transition-colors cursor-pointer"
          >
            Taking too long? Show a demo result instead
          </button>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";

const MESSAGES = [
  "Reading the description...",
  "Extracting ingredients and techniques...",
  "Cross-referencing regional knowledge...",
  "Reconstructing the recipe...",
  "Generating heritage card...",
];

export default function LoadingPanel({ inputText }) {
  const [visibleCount, setVisibleCount] = useState(0);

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

  return (
    <div className="max-w-[640px] mx-auto mt-8">
      <div className="bg-bg-alt border border-border-light rounded-xl p-5 mb-8">
        <p className="font-arabic text-[15px] text-text-secondary leading-relaxed" dir="rtl">
          {inputText}
        </p>
      </div>
      <div className="space-y-3 text-center">
        {MESSAGES.slice(0, visibleCount).map((msg, i) => (
          <p key={i} className="text-text-secondary italic text-[15px] animate-fade-in">
            {msg}
          </p>
        ))}
        {visibleCount < MESSAGES.length && (
          <div className="w-2 h-2 rounded-full bg-terracotta animate-pulse mx-auto mt-4" />
        )}
      </div>
    </div>
  );
}

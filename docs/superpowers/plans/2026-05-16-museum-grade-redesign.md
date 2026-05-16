# Museum-Grade Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform WIRATHA's UI from a solid web app into a museum-grade heritage experience across all three screens (landing, loading, result) while keeping the app demo-able at every step.

**Architecture:** Incremental CSS-first approach. Expand the design token system in index.css first, then update components one screen at a time. Each task produces a working app. New state `reveal` is added between `loading` and `result` in the state machine.

**Tech Stack:** React 19, Tailwind CSS 4, Vite 8, Recharts 3. No new dependencies.

---

### Task 1: Expand OKLCH Design Token System

**Files:**
- Modify: `src/index.css:1-65` (the `@theme` block)

This task adds all new tokens the redesign needs. No visual change yet; just the foundation.

- [ ] **Step 1: Add new tokens to the `@theme` block in index.css**

Replace the entire `@theme { ... }` block (lines 3-65) with:

```css
@theme {
  /* Background colors */
  --color-bg: #FAF7F2;
  --color-bg-alt: #F5F0EB;
  --color-bg-warm: #EDE3D5;
  --color-surface: #FFFCF8;
  --color-surface-warm: #F8F2EB;
  --color-surface-extraction: #FAF5EF;
  --color-surface-nutrition: #FBF8F4;

  /* Text colors */
  --color-text: #1A1A1A;
  --color-text-secondary: #4A4640;
  --color-text-muted: #555550;

  /* Terracotta */
  --color-terracotta: #C2703E;
  --color-terracotta-light: #E8A87C;
  --color-terracotta-dark: #9A5A2F;
  --color-terracotta-darker: #7E4824;

  /* Clay */
  --color-clay: #B5652B;
  --color-clay-deep: #8B4513;
  --color-clay-border: rgba(139, 69, 19, 0.12);

  /* Sand */
  --color-sand: #D4A76A;
  --color-sand-light: #E8D5B7;

  /* Sadu */
  --color-sadu-red: #8B2500;
  --color-sadu-dark: #3D1C0A;
  --color-sadu-red-subtle: rgba(139, 37, 0, 0.06);
  --color-sadu-red-border: rgba(139, 37, 0, 0.12);

  /* Heritage greens / gold */
  --color-sage: #6B8F71;
  --color-sage-text: #4A6D50;
  --color-sage-bg: rgba(107, 143, 113, 0.08);
  --color-sage-border: rgba(107, 143, 113, 0.2);
  --color-deep-green: #064E3B;
  --color-gold: #B8860B;

  /* Confidence levels */
  --color-confirmed: #22C55E;
  --color-confirmed-bg: #F0FDF4;
  --color-confirmed-text: #15803d;
  --color-confirmed-border: rgba(34, 197, 94, 0.2);
  --color-inferred: #F59E0B;
  --color-inferred-bg: #FFFBEB;
  --color-inferred-text: #b45309;
  --color-inferred-border: rgba(245, 158, 11, 0.2);
  --color-speculative: #EF4444;
  --color-speculative-bg: #FEF2F2;
  --color-speculative-text: #b91c1c;
  --color-speculative-border: rgba(239, 68, 68, 0.2);

  /* Borders */
  --color-border: #D4C5B2;
  --color-border-light: #E8E0D4;
  --color-border-warm: #C9B89C;
  --color-border-subtle: rgba(212, 197, 178, 0.5);

  /* Input surfaces */
  --color-surface-input: #FFFAF4;
  --color-surface-input-focus: #FFF8F0;

  /* Weave track */
  --color-weave-track: #EDE8E0;

  /* Font families */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-sans: 'IBM Plex Sans', system-ui, sans-serif;
  --font-arabic: 'Noto Naskh Arabic', 'Traditional Arabic', serif;
  --font-mono: 'IBM Plex Mono', monospace;
}
```

- [ ] **Step 2: Verify the app still renders**

Run: `npm run dev`

Open `http://localhost:5173` in a browser. Everything should look identical to before. The new tokens are defined but not yet consumed.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "feat: expand design token system with OKLCH-aligned heritage tokens"
```

---

### Task 2: Add New CSS Classes for Sadu Patterns and Animations

**Files:**
- Modify: `src/index.css` (append after existing animations section, line ~229)

Adds all the new CSS classes the redesigned components will use.

- [ ] **Step 1: Append new CSS sections to end of index.css**

Add these sections after the existing `@keyframes dots` block (end of file):

```css
/* ═══════════════════════════════════════════
   Museum-grade Sadu patterns
   ═══════════════════════════════════════════ */

.sadu-top-band {
  height: 8px;
  background: repeating-linear-gradient(90deg,
    var(--color-sadu-dark) 0px, var(--color-sadu-dark) 12px,
    var(--color-sadu-red) 12px, var(--color-sadu-red) 20px,
    var(--color-terracotta) 20px, var(--color-terracotta) 28px,
    var(--color-sand) 28px, var(--color-sand) 32px,
    var(--color-terracotta) 32px, var(--color-terracotta) 40px,
    var(--color-sadu-red) 40px, var(--color-sadu-red) 48px,
    var(--color-sadu-dark) 48px, var(--color-sadu-dark) 60px
  );
}

.sadu-accent-strip {
  height: 4px;
  background: repeating-linear-gradient(90deg,
    var(--color-sadu-dark) 0px, var(--color-sadu-dark) 8px,
    var(--color-sadu-red) 8px, var(--color-sadu-red) 14px,
    var(--color-terracotta) 14px, var(--color-terracotta) 20px,
    var(--color-sand) 20px, var(--color-sand) 24px,
    var(--color-terracotta) 24px, var(--color-terracotta) 30px,
    var(--color-sadu-red) 30px, var(--color-sadu-red) 36px,
    var(--color-sadu-dark) 36px, var(--color-sadu-dark) 44px
  );
}

.sadu-divider-mini {
  width: 200px;
  height: 6px;
  margin: 0 auto;
  border-radius: 1px;
  opacity: 0.6;
  background: repeating-linear-gradient(90deg,
    var(--color-sadu-dark) 0px, var(--color-sadu-dark) 6px,
    var(--color-terracotta) 6px, var(--color-terracotta) 10px,
    var(--color-sand) 10px, var(--color-sand) 12px,
    var(--color-terracotta) 12px, var(--color-terracotta) 16px,
    var(--color-sadu-dark) 16px, var(--color-sadu-dark) 22px
  );
}

.sadu-bg-drift {
  position: absolute;
  inset: 0;
  opacity: 0.035;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cpolygon points='80,20 100,40 80,60 60,40' fill='none' stroke='%238B4513' stroke-width='0.75'/%3E%3Cpolygon points='80,60 100,80 80,100 60,80' fill='none' stroke='%238B4513' stroke-width='0.75'/%3E%3Cpolygon points='80,100 100,120 80,140 60,120' fill='none' stroke='%238B4513' stroke-width='0.75'/%3E%3Cline x1='0' y1='40' x2='60' y2='40' stroke='%23C2703E' stroke-width='0.4'/%3E%3Cline x1='100' y1='40' x2='160' y2='40' stroke='%23C2703E' stroke-width='0.4'/%3E%3Cline x1='0' y1='80' x2='60' y2='80' stroke='%23C2703E' stroke-width='0.4'/%3E%3Cline x1='100' y1='80' x2='160' y2='80' stroke='%23C2703E' stroke-width='0.4'/%3E%3Cline x1='0' y1='120' x2='60' y2='120' stroke='%23C2703E' stroke-width='0.4'/%3E%3Cline x1='100' y1='120' x2='160' y2='120' stroke='%23C2703E' stroke-width='0.4'/%3E%3Cpolygon points='20,70 30,60 40,70' fill='%238B2500' opacity='0.3'/%3E%3Cpolygon points='120,70 130,60 140,70' fill='%238B2500' opacity='0.3'/%3E%3Cpolygon points='20,110 30,100 40,110' fill='%238B2500' opacity='0.3'/%3E%3Cpolygon points='120,110 130,100 140,110' fill='%238B2500' opacity='0.3'/%3E%3C/svg%3E");
  background-size: 160px 160px;
  animation: sadu-drift 40s linear infinite;
}

@keyframes sadu-drift {
  from { transform: translate(0, 0); }
  to { transform: translate(160px, 160px); }
}

/* ═══════════════════════════════════════════
   Phase tracker (loading screen)
   ═══════════════════════════════════════════ */

.phase-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
}

.phase-dot-active {
  background: var(--color-terracotta);
  box-shadow: 0 0 0 4px rgba(194, 112, 62, 0.15);
}

.phase-dot-done {
  background: var(--color-confirmed);
}

.phase-dot-done::after {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: white;
}

/* ═══════════════════════════════════════════
   Sadu weaving progress bar
   ═══════════════════════════════════════════ */

.weave-track {
  width: 100%;
  height: 40px;
  position: relative;
  overflow: hidden;
  border-radius: 6px;
  background: var(--color-weave-track);
  border: 1px solid var(--color-border);
}

.weave-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  transform-origin: left center;
  will-change: transform;
  background: repeating-linear-gradient(90deg,
    var(--color-sadu-dark) 0px, var(--color-sadu-dark) 8px,
    var(--color-sadu-red) 8px, var(--color-sadu-red) 14px,
    var(--color-terracotta) 14px, var(--color-terracotta) 20px,
    var(--color-sand) 20px, var(--color-sand) 24px,
    var(--color-terracotta) 24px, var(--color-terracotta) 30px,
    var(--color-sadu-red) 30px, var(--color-sadu-red) 36px,
    var(--color-sadu-dark) 36px, var(--color-sadu-dark) 44px
  );
}

/* ═══════════════════════════════════════════
   Extraction items
   ═══════════════════════════════════════════ */

@keyframes item-appear {
  from { opacity: 0; transform: translateY(8px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.extraction-item {
  animation: item-appear 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}

/* ═══════════════════════════════════════════
   Heritage card scallops
   ═══════════════════════════════════════════ */

.heritage-scallop-top {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 12px;
  clip-path: polygon(
    0% 0%, 6.25% 100%, 12.5% 0%, 18.75% 100%, 25% 0%, 31.25% 100%, 37.5% 0%, 43.75% 100%,
    50% 0%, 56.25% 100%, 62.5% 0%, 68.75% 100%, 75% 0%, 81.25% 100%, 87.5% 0%, 93.75% 100%, 100% 0%
  );
  background: var(--color-surface-warm);
}

.heritage-scallop-bottom {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 12px;
  clip-path: polygon(
    0% 100%, 6.25% 0%, 12.5% 100%, 18.75% 0%, 25% 100%, 31.25% 0%, 37.5% 100%, 43.75% 0%,
    50% 100%, 56.25% 0%, 62.5% 100%, 68.75% 0%, 75% 100%, 81.25% 0%, 87.5% 100%, 93.75% 0%, 100% 100%
  );
  background: var(--color-surface-warm);
}

/* ═══════════════════════════════════════════
   Confidence band (reveal panel)
   ═══════════════════════════════════════════ */

.confidence-band {
  display: flex;
  align-items: stretch;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  height: 36px;
}

.conf-segment {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.5px;
  white-space: nowrap;
}
```

- [ ] **Step 2: Verify the app still renders**

Run: `npm run dev` — open browser, everything should look identical.

- [ ] **Step 3: Commit**

```bash
git add src/index.css
git commit -m "feat: add museum-grade CSS classes for Sadu patterns, phases, weave bar, scallops"
```

---

### Task 3: Create Keywords Data File for Cosmetic Extraction

**Files:**
- Create: `src/data/keywords.js`

Simple keyword detection: match Arabic words in the input text and produce cosmetic extraction items for the loading screen.

- [ ] **Step 1: Create the keywords file**

```javascript
const KEYWORD_MAP = [
  { arabic: "رز", english: "Rice", confidence: "confirmed" },
  { arabic: "دجاج", english: "Chicken", confidence: "confirmed" },
  { arabic: "لحم", english: "Meat/Lamb", confidence: "confirmed" },
  { arabic: "غنم", english: "Lamb", confidence: "confirmed" },
  { arabic: "سمك", english: "Fish", confidence: "confirmed" },
  { arabic: "بيض", english: "Eggs", confidence: "confirmed" },
  { arabic: "فول", english: "Fava beans", confidence: "confirmed" },
  { arabic: "خبز", english: "Bread", confidence: "confirmed" },
  { arabic: "حامض", english: "Sour element", confidence: "confirmed" },
  { arabic: "ليمون", english: "Lime/Lemon", confidence: "inferred" },
  { arabic: "زعفران", english: "Saffron", confidence: "inferred" },
  { arabic: "كركم", english: "Turmeric", confidence: "inferred" },
  { arabic: "بهارات", english: "Spice blend", confidence: "inferred" },
  { arabic: "كمون", english: "Cumin", confidence: "inferred" },
  { arabic: "عسل", english: "Honey", confidence: "confirmed" },
  { arabic: "سمن", english: "Ghee", confidence: "confirmed" },
  { arabic: "موز", english: "Banana", confidence: "confirmed" },
  { arabic: "تمر", english: "Dates", confidence: "inferred" },
  { arabic: "زيت زيتون", english: "Olive oil", confidence: "confirmed" },
  { arabic: "بصل", english: "Onion", confidence: "inferred" },
  { arabic: "طماط", english: "Tomato", confidence: "inferred" },
  { arabic: "زبيب", english: "Raisins", confidence: "confirmed" },
  { arabic: "لوز", english: "Almonds", confidence: "confirmed" },
  { arabic: "الأحساء", english: "Al-Ahsa region", confidence: "confirmed" },
  { arabic: "حجاز", english: "Hejazi region", confidence: "confirmed" },
  { arabic: "عسير", english: "Asiri region", confidence: "confirmed" },
  { arabic: "نجد", english: "Najdi region", confidence: "confirmed" },
  { arabic: "مقرمش", english: "Crispy layer", confidence: "confirmed" },
  { arabic: "محمر", english: "Browned/crispy", confidence: "confirmed" },
];

const SPECULATIVE_EXTRAS = [
  { arabic: "", english: "Rosewater", confidence: "speculative" },
  { arabic: "", english: "Saffron coloring", confidence: "speculative" },
  { arabic: "", english: "Cardamom", confidence: "speculative" },
];

export function extractKeywords(inputText) {
  const found = KEYWORD_MAP.filter((kw) => inputText.includes(kw.arabic));
  const items = found.slice(0, 6);

  if (items.length < 4) {
    items.push(SPECULATIVE_EXTRAS[0]);
  }
  if (items.length < 8) {
    items.push(SPECULATIVE_EXTRAS[1]);
  }

  return items.slice(0, 8);
}
```

- [ ] **Step 2: Commit**

```bash
git add src/data/keywords.js
git commit -m "feat: add Arabic keyword detection for cosmetic loading extraction"
```

---

### Task 4: Redesign Landing Page (Header + InputPanel)

**Files:**
- Modify: `src/components/Header.jsx` (full rewrite)
- Modify: `src/components/InputPanel.jsx` (full rewrite)
- Modify: `src/App.jsx:57-75` (landing state layout)

This is the biggest visual change. The header and input become one unified full-screen composition.

- [ ] **Step 1: Rewrite Header.jsx**

Replace the entire file:

```jsx
export default function Header() {
  return (
    <header className="text-center">
      <h1 className="font-arabic text-[96px] font-bold text-clay-deep leading-none" lang="ar" dir="rtl">
        وراثة
      </h1>
      <p className="font-display text-[15px] tracking-[10px] uppercase text-terracotta mt-2.5 font-semibold">
        Wiratha
      </p>

      <div className="sadu-divider-mini my-8" role="separator" aria-hidden="true" />

      <p className="text-[13px] text-text-secondary tracking-[2px] uppercase font-sans font-medium">
        Preserving what grandmothers never wrote down
      </p>
    </header>
  );
}
```

- [ ] **Step 2: Rewrite InputPanel.jsx**

Replace the entire file:

```jsx
import { useState } from "react";
import { EXAMPLES } from "../data/examples";

export default function InputPanel({ inputText, onInputChange, onReconstruct, apiKey, onApiKeyChange }) {
  const isDisabled = inputText.length < 20;
  const [showApiInput, setShowApiInput] = useState(false);
  const hasKey = apiKey.length > 0;

  return (
    <div className="max-w-[560px] mx-auto mt-10">
      <h2 className="font-arabic text-[32px] font-semibold text-clay-deep text-center leading-tight" dir="rtl" lang="ar">
        ماذا طبخت جدتك؟
      </h2>
      <p className="text-center text-[14px] text-text-muted mt-1.5 mb-7">
        What did your grandmother cook?
      </p>

      <div className="rounded-[14px] overflow-hidden border-[1.5px] border-border-warm bg-surface shadow-warm focus-within:border-terracotta focus-within:ring-3 focus-within:ring-terracotta/10 transition-[border-color,box-shadow] duration-250">
        <div className="sadu-accent-strip" aria-hidden="true" />
        <label htmlFor="recipe-input" className="sr-only">Describe the dish you remember in Arabic</label>
        <textarea
          id="recipe-input"
          dir="rtl"
          lang="ar"
          placeholder="صفي الطبخة اللي تتذكرينها... حتى لو ما تتذكرين كل شي"
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          className="w-full min-h-[130px] p-5 bg-transparent font-arabic text-[17px] leading-[2] text-text border-0 outline-none resize-y placeholder:text-text-muted/40"
        />
        <div className="text-left px-5 pb-3 font-mono text-[11px] text-text-muted" aria-live="polite">
          {inputText.length} / 20 min
        </div>
      </div>

      <div className="flex gap-2 justify-center flex-wrap mt-4 mb-5" role="group" aria-label="Example recipe descriptions">
        {EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            type="button"
            lang="ar"
            dir="rtl"
            onClick={() => onInputChange(ex.text)}
            className="min-h-[44px] px-5 py-2.5 bg-surface border border-border rounded-full font-arabic text-[13px] text-clay-deep cursor-pointer transition-[border-color,background-color,transform] duration-200 hover:border-terracotta hover:bg-terracotta/[0.04] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
          >
            {ex.label_arabic}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onReconstruct}
        disabled={isDisabled}
        aria-describedby={isDisabled ? "input-hint" : undefined}
        aria-label="Reconstruct recipe from description"
        className="w-full py-[18px] bg-terracotta-dark text-white rounded-[14px] cursor-pointer shadow-btn transition-[background-color,transform,box-shadow] duration-200 hover:bg-terracotta-darker hover:-translate-y-0.5 hover:shadow-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 active:translate-y-0 active:shadow-btn-sm disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none disabled:shadow-none"
      >
        <span className="font-arabic text-[20px] font-semibold leading-none" lang="ar">استعد الوصفة</span>
        <span className="block text-[11px] text-white/75 mt-1 font-sans tracking-[3px] uppercase">Reconstruct Recipe</span>
      </button>

      {isDisabled && (
        <p id="input-hint" className="text-[11px] text-text-muted mt-2 text-center">
          Enter at least 20 characters to begin
        </p>
      )}

      {showApiInput ? (
        <div className="mt-6 flex gap-2 items-center max-w-[400px] mx-auto">
          <label htmlFor="api-key" className="sr-only">Anthropic API key</label>
          <input
            id="api-key"
            type="password"
            placeholder="sk-ant-..."
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg font-mono text-xs text-text outline-none focus:border-terracotta transition-colors"
          />
          <button type="button" onClick={() => setShowApiInput(false)} className="text-xs text-text-muted hover:text-terracotta cursor-pointer">Done</button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => !hasKey && setShowApiInput(true)}
          className="fixed bottom-5 right-6 flex items-center gap-2 px-3 py-2 rounded-lg min-h-[44px] opacity-50 hover:opacity-100 transition-opacity cursor-pointer z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
          aria-label={hasKey ? "API connected" : "Click to enter API key"}
        >
          <span className={`w-[7px] h-[7px] rounded-full ${hasKey ? "bg-confirmed shadow-[0_0_6px_rgba(34,197,94,0.4)]" : "bg-speculative"}`} aria-hidden="true" />
          <span className="font-mono text-[11px] text-text-muted tracking-[1px]">{hasKey ? "API Connected" : "API Key Missing"}</span>
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 3: Update App.jsx landing layout**

In `src/App.jsx`, replace the entire return block (lines 57-118):

```jsx
  const isInput = appState === "input";

  return (
    <div className="min-h-screen bg-bg relative">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-terracotta-dark focus:text-white focus:rounded-lg focus:text-sm">
        Skip to content
      </a>

      {isInput && <div className="sadu-bg-drift" />}
      <div className="sadu-top-band relative" />

      <main id="main-content" className={`max-w-6xl mx-auto px-6 relative ${isInput ? "min-h-[calc(100vh-8px)] flex flex-col justify-center py-8" : "pb-12"}`}>
        <Header />

        {isInput && (
          <InputPanel
            inputText={inputText}
            onInputChange={setInputText}
            onReconstruct={handleReconstruct}
            apiKey={apiKey}
            onApiKeyChange={setApiKey}
          />
        )}

        {isInput && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-[6px] opacity-25" aria-hidden="true">
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-terracotta"><polygon points="6,0 12,8 0,8" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-sand"><polygon points="6,8 12,0 0,0" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-terracotta"><polygon points="6,0 12,8 0,8" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-sand"><polygon points="6,8 12,0 0,0" fill="currentColor"/></svg>
            <svg viewBox="0 0 12 8" className="w-3 h-2 text-terracotta"><polygon points="6,0 12,8 0,8" fill="currentColor"/></svg>
          </div>
        )}

        <div aria-live="polite">
          {appState === "loading" && (
            <div className={transitioning ? "animate-fade-out" : ""}>
              <LoadingPanel inputText={inputText} onShowDemo={handleShowDemo} />
            </div>
          )}

          {appState === "result" && result && !result._raw && (
            <ResultPanel result={result} onTryAnother={handleTryAnother} />
          )}

          {appState === "result" && result && result._raw && (
            <div className="max-w-6xl mx-auto mt-8">
              <div className="bg-surface border border-border rounded-2xl p-8 shadow-warm">
                <pre className="font-arabic text-[15px] leading-relaxed whitespace-pre-wrap" dir="rtl" lang="ar">
                  {result.text}
                </pre>
              </div>
              <div className="flex justify-center mt-8">
                <button
                  type="button"
                  onClick={handleTryAnother}
                  className="px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta-dark hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer"
                >
                  Try Another
                </button>
              </div>
            </div>
          )}

          {appState === "error" && (
            <ErrorState
              message={error}
              onRetry={handleRetry}
              onShowDemo={handleShowDemo}
            />
          )}
        </div>
      </main>
    </div>
  );
```

- [ ] **Step 4: Verify landing page in browser**

Run: `npm run dev` — open browser. You should see:
- Full-screen centered layout with Sadu background drifting
- 96px Arabic title
- Mini Sadu band divider (not diamond)
- New tagline
- Textarea with accent strip and char count
- Example chips without emoji
- API status indicator in bottom-right corner

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.jsx src/components/InputPanel.jsx src/App.jsx
git commit -m "feat: redesign landing page as full-screen museum-grade composition"
```

---

### Task 5: Rewrite Loading Panel with Phase Tracker and Weave Bar

**Files:**
- Modify: `src/components/LoadingPanel.jsx` (full rewrite)

- [ ] **Step 1: Rewrite LoadingPanel.jsx**

Replace the entire file:

```jsx
import { useState, useEffect } from "react";
import { extractKeywords } from "../data/keywords";

const PHASES = [
  { key: "read", label: "Read", en: "Reading the description...", ar: "قراءة الوصف..." },
  { key: "extract", label: "Extract", en: "Extracting ingredients and techniques...", ar: "استخراج المكونات والتقنيات..." },
  { key: "crossref", label: "Cross-ref", en: "Cross-referencing regional knowledge...", ar: "مقارنة مع المعرفة الإقليمية..." },
  { key: "rebuild", label: "Rebuild", en: "Reconstructing the recipe...", ar: "إعادة بناء الوصفة..." },
  { key: "heritage", label: "Heritage", en: "Generating heritage card...", ar: "إنشاء بطاقة التراث..." },
];

const PHASE_TIMES = [0.5, 2.0, 4.0, 6.0, 8.0];

export default function LoadingPanel({ inputText, onShowDemo }) {
  const [activePhase, setActivePhase] = useState(-1);
  const [showFallback, setShowFallback] = useState(false);
  const [visibleItems, setVisibleItems] = useState(0);

  const keywords = extractKeywords(inputText);
  const weaveProgress = Math.min((activePhase + 1) / PHASES.length, 1);

  useEffect(() => {
    const timers = PHASE_TIMES.map((time, i) =>
      setTimeout(() => setActivePhase(i), time * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (activePhase < 1) return;
    const startDelay = 500;
    const timers = keywords.map((_, i) =>
      setTimeout(() => setVisibleItems(i + 1), startDelay + i * 300)
    );
    return () => timers.forEach(clearTimeout);
  }, [activePhase >= 1]);

  useEffect(() => {
    const timeout = setTimeout(() => setShowFallback(true), 18000);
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
```

- [ ] **Step 2: Verify loading screen in browser**

Open the app, click an example, click Reconstruct. You should see:
- Input echo with "Original Memory" label
- 5-phase dot tracker with connectors
- Bilingual messages updating as phases progress
- Sadu textile weaving across the progress bar
- Extraction items appearing one by one with confidence colors
- Fallback button at 18s

- [ ] **Step 3: Commit**

```bash
git add src/components/LoadingPanel.jsx
git commit -m "feat: rewrite loading panel with phase tracker, weave bar, and extraction viz"
```

---

### Task 6: Create RevealPanel and Wire Up State Machine

**Files:**
- Create: `src/components/RevealPanel.jsx`
- Modify: `src/App.jsx` (add reveal state)

- [ ] **Step 1: Create RevealPanel.jsx**

```jsx
import { useEffect } from "react";

export default function RevealPanel({ result, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const { dish_name, confidence_scores, recipe } = result;

  const confirmed = recipe.ingredients.filter((i) => i.confidence === "confirmed").length +
    recipe.steps.filter((s) => s.confidence === "confirmed").length;
  const inferred = recipe.ingredients.filter((i) => i.confidence === "inferred").length +
    recipe.steps.filter((s) => s.confidence === "inferred").length;
  const speculative = recipe.ingredients.filter((i) => i.confidence === "speculative").length +
    recipe.steps.filter((s) => s.confidence === "speculative").length;
  const total = confirmed + inferred + speculative;

  const avg = Math.round(
    (confidence_scores.ingredients + confidence_scores.technique +
     confidence_scores.spicing + confidence_scores.timing +
     confidence_scores.cultural_context) / 5
  );

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-fade-in">
      <svg className="w-14 h-14 mb-7 opacity-50" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <polygon points="28,4 40,16 28,28 16,16" stroke="currentColor" strokeWidth="1.2" className="text-terracotta" />
        <polygon points="28,28 40,40 28,52 16,40" stroke="currentColor" strokeWidth="1.2" className="text-terracotta" />
        <line x1="4" y1="16" x2="16" y2="16" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
        <line x1="40" y1="16" x2="52" y2="16" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
        <line x1="4" y1="40" x2="16" y2="40" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
        <line x1="40" y1="40" x2="52" y2="40" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
      </svg>

      <h2 className="font-arabic text-[36px] font-bold text-clay-deep" lang="ar" dir="rtl">{dish_name.arabic}</h2>
      <p className="font-display text-[17px] text-text-secondary font-medium mt-1">{dish_name.english}</p>

      <div className="confidence-band mt-8 w-full max-w-[400px]" role="img" aria-label={`Confidence: ${confirmed} confirmed, ${inferred} inferred, ${speculative} speculative`}>
        <div className="conf-segment bg-confirmed-bg text-confirmed-text border-r border-confirmed-border" style={{ flex: confirmed || 1 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-confirmed flex-shrink-0" aria-hidden="true" />
          {confirmed} confirmed
        </div>
        <div className="conf-segment bg-inferred-bg text-inferred-text border-r border-inferred-border" style={{ flex: inferred || 1 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-inferred flex-shrink-0" aria-hidden="true" />
          {inferred} inferred
        </div>
        <div className="conf-segment bg-speculative-bg text-speculative-text" style={{ flex: speculative || 1 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-speculative flex-shrink-0" aria-hidden="true" />
          {speculative} speculative
        </div>
      </div>

      <p className="mt-5 font-mono text-[12px] text-text-muted tracking-[1px]">
        Overall reconstruction: <strong className="text-terracotta-dark text-[14px]">{avg}%</strong> confidence
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Wire reveal state into App.jsx**

Add `RevealPanel` import at the top of App.jsx:

```jsx
import RevealPanel from "./components/RevealPanel";
```

In the `handleReconstruct` function, change the success path so it goes to `"reveal"` instead of directly to `"result"`:

```jsx
  async function handleReconstruct() {
    setAppState("loading");
    setError(null);
    try {
      const data = await reconstructRecipe(apiKey, SYSTEM_PROMPT, inputText);
      if (!data.error) {
        setCachedResult(data);
        setResult(data);
        setAppState("reveal");
      }
    } catch (err) {
      setError(err.message);
      setAppState("error");
    }
  }
```

Add a handler for when the reveal finishes:

```jsx
  function handleRevealComplete() {
    setAppState("result");
  }
```

In the `<div aria-live="polite">` section, add the reveal state before the result state:

```jsx
          {appState === "reveal" && result && !result._raw && (
            <RevealPanel result={result} onComplete={handleRevealComplete} />
          )}
```

Also update `handleShowDemo` to skip reveal for demo results:

```jsx
  function handleShowDemo() {
    setResult(CACHED_RESPONSE);
    setAppState("result");
  }
```

- [ ] **Step 3: Verify the full flow**

Open app → click example → click Reconstruct. You should see:
1. Loading with phases, weave bar, extraction items
2. Brief reveal showing dish name + confidence band (1.5s)
3. Full result page

Also test: click "Taking too long? Show a demo result" → should skip reveal and go straight to result.

- [ ] **Step 4: Commit**

```bash
git add src/components/RevealPanel.jsx src/App.jsx
git commit -m "feat: add reveal interstitial panel with confidence band between loading and result"
```

---

### Task 7: Redesign ResultPanel with Two-Column Layout

**Files:**
- Modify: `src/components/ResultPanel.jsx` (full rewrite)

- [ ] **Step 1: Rewrite ResultPanel.jsx**

Replace the entire file:

```jsx
import { useState } from "react";
import DishHeader from "./DishHeader";
import RecipeCard from "./RecipeCard";
import HeritageCard from "./HeritageCard";
import ConfidenceChart from "./ConfidenceChart";
import { DOT_STYLES } from "../utils/theme";

export default function ResultPanel({ result, onTryAnother }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const { recipe } = result;
    const lines = [];
    lines.push(`${result.dish_name.english} (${result.dish_name.arabic})\n`);
    lines.push("Ingredients:");
    recipe.ingredients.forEach((ing) => {
      lines.push(`  ${ing.quantity} ${ing.name_english}`);
    });
    lines.push("\nMethod:");
    recipe.steps.forEach((step) => {
      lines.push(`  ${step.step_number}. ${step.instruction}`);
    });
    navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-8">
      <div role="group" aria-label="Confidence level legend" className="flex gap-4 justify-center py-2 px-5 bg-surface border border-border rounded-full w-fit mx-auto mb-7">
        {["confirmed", "inferred", "speculative"].map((level) => (
          <div key={level} className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
            <span className={`w-[7px] h-[7px] rounded-full ${DOT_STYLES[level]}`} aria-hidden="true" />
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </div>
        ))}
      </div>

      <div className="animate-fade-in">
        <DishHeader result={result} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start mt-7">
        <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
          <RecipeCard result={result} />
        </div>
        <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
          <HeritageCard result={result} />
        </div>
      </div>

      <div className="animate-fade-in mt-7" style={{ animationDelay: "400ms" }}>
        <ConfidenceChart result={result} />
      </div>

      <footer className="flex gap-3 justify-center mt-10 pt-7 border-t border-border">
        <button
          type="button"
          onClick={onTryAnother}
          className="px-6 py-3 border border-border rounded-[10px] bg-surface text-text-secondary font-sans text-[13px] font-medium min-h-[44px] hover:border-terracotta hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 transition-[border-color,color] duration-200 cursor-pointer"
        >
          Try Another
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="px-6 py-3 bg-terracotta-dark text-white rounded-[10px] font-sans text-[13px] font-medium min-h-[44px] shadow-btn-sm hover:bg-terracotta-darker hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 transition-[background-color,transform] duration-200 cursor-pointer"
        >
          {copied ? "Copied!" : "Copy Recipe"}
        </button>
      </footer>

      <p className="text-center mt-5 mb-12 font-mono text-[10px] tracking-[2px] uppercase text-text-muted" aria-hidden="true">
        Preserved by WIRATHA · May 2026
      </p>
    </div>
  );
}
```

- [ ] **Step 2: Verify result page layout**

Use cached demo result to check: two-column grid, legend bar at top, stamp at bottom, footer buttons.

- [ ] **Step 3: Commit**

```bash
git add src/components/ResultPanel.jsx
git commit -m "feat: redesign result panel with legend bar, two-column grid, and preservation stamp"
```

---

### Task 8: Update DishHeader with Sadu Accent

**Files:**
- Modify: `src/components/DishHeader.jsx` (full rewrite)

- [ ] **Step 1: Rewrite DishHeader.jsx**

```jsx
export default function DishHeader({ result }) {
  const { dish_name, region, summary } = result;

  return (
    <header className="bg-gradient-to-br from-surface-warm to-bg-warm border border-border-warm rounded-2xl overflow-hidden shadow-warm-lg relative">
      <div className="sadu-accent-strip" style={{ borderRadius: "16px 16px 0 0" }} aria-hidden="true" />

      <div className="p-8 pt-7">
        <h1 className="font-arabic text-[52px] font-bold text-clay-deep leading-tight" dir="rtl" lang="ar">
          {dish_name.arabic}
        </h1>
        <p className="font-display text-[22px] font-semibold text-text-secondary mt-1">
          {dish_name.english}
        </p>

        <div className="flex items-center gap-3 mt-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sage-bg border border-sage-border rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
            <span className="font-mono text-xs font-medium text-sage-text">{region.name}</span>
          </div>
          {region.name_arabic && (
            <span className="font-arabic text-sm text-sage-text/70" lang="ar">{region.name_arabic}</span>
          )}
        </div>

        <p className="mt-5 text-[15px] text-text-secondary leading-relaxed max-w-[600px]">
          {summary}
        </p>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/DishHeader.jsx
git commit -m "feat: update DishHeader with Sadu accent strip and sage badge tokens"
```

---

### Task 9: Update RecipeCard with Bilingual Headers

**Files:**
- Modify: `src/components/RecipeCard.jsx` (full rewrite)

- [ ] **Step 1: Rewrite RecipeCard.jsx**

```jsx
import ConfidenceTag from "./ConfidenceTag";
import Tooltip from "./Tooltip";
import { DOT_STYLES } from "../utils/theme";

export default function RecipeCard({ result }) {
  const { recipe } = result;
  const { servings, prep_time, cook_time, ingredients, steps } = recipe;

  return (
    <article className="bg-surface border border-border rounded-[14px] p-7">
      <div className="flex items-baseline gap-2.5">
        <h2 className="font-display text-xl font-semibold text-text">Reconstructed Recipe</h2>
        <span className="font-arabic text-sm text-text-muted" lang="ar">الوصفة</span>
      </div>

      <div className="flex items-center gap-3 mt-1.5 font-mono text-[11px] text-text-muted">
        <span>Serves {servings}</span>
        <span className="text-border">|</span>
        <span>Prep: {prep_time}</span>
        <span className="text-border">|</span>
        <span>Cook: {cook_time}</span>
      </div>

      <div className="flex items-center gap-2.5 mt-5 mb-3.5">
        <span className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta-dark">Ingredients</span>
        <span className="font-arabic text-[11px] text-terracotta/50" lang="ar">المكونات</span>
        <div className="flex-1 h-px bg-border" aria-hidden="true" />
      </div>

      <ul className="space-y-0" aria-label="Ingredients with confidence levels">
        {ingredients.map((ingredient, i) => (
          <li key={i} className="border-b border-border-subtle last:border-b-0">
            <Tooltip text={ingredient.reasoning}>
              <div className="flex items-center gap-2.5 py-2">
                <span
                  className={`flex-none w-[7px] h-[7px] rounded-full ${DOT_STYLES[ingredient.confidence] || ""}`}
                  aria-label={ingredient.confidence}
                />
                <span className="flex-1 min-w-0 text-[13px] font-medium text-text">{ingredient.name_english}</span>
                <span className="font-mono text-[11px] text-text-muted whitespace-nowrap flex-none">{ingredient.quantity}</span>
              </div>
            </Tooltip>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2.5 mt-5 mb-3.5">
        <span className="font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta-dark">Method</span>
        <span className="font-arabic text-[11px] text-terracotta/50" lang="ar">الطريقة</span>
        <div className="flex-1 h-px bg-border" aria-hidden="true" />
      </div>

      <ol className="space-y-3" aria-label="Cooking method with confidence levels">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 items-start">
            <span className="flex-none w-[26px] h-[26px] rounded-full bg-terracotta/[0.08] flex items-center justify-center font-display text-[13px] font-semibold text-terracotta mt-0.5" aria-hidden="true">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-text-secondary leading-relaxed">{step.instruction}</p>
              <div className="mt-1.5">
                <ConfidenceTag level={step.confidence} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/RecipeCard.jsx
git commit -m "feat: update RecipeCard with bilingual headers and border-subtle tokens"
```

---

### Task 10: Redesign HeritageCard with Scallops and Asymmetric Nutrition

**Files:**
- Modify: `src/components/HeritageCard.jsx` (full rewrite)

- [ ] **Step 1: Rewrite HeritageCard.jsx**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/HeritageCard.jsx
git commit -m "feat: redesign HeritageCard with scallops, h3 headings, and asymmetric nutrition"
```

---

### Task 11: Update ConfidenceChart with Grid Layout and Loom Icon

**Files:**
- Modify: `src/components/ConfidenceChart.jsx` (full rewrite)

- [ ] **Step 1: Rewrite ConfidenceChart.jsx**

```jsx
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";
import { THEME } from "../utils/theme";

export default function ConfidenceChart({ result }) {
  const { confidence_scores, reconstruction_narrative } = result;

  const chartData = [
    { axis: "Ingredients", value: confidence_scores.ingredients },
    { axis: "Technique", value: confidence_scores.technique },
    { axis: "Spicing", value: confidence_scores.spicing },
    { axis: "Timing", value: confidence_scores.timing },
    { axis: "Cultural", value: confidence_scores.cultural_context },
  ];

  return (
    <section className="bg-surface border border-border rounded-[14px] p-7" aria-label="Confidence analysis">
      <div className="flex items-baseline gap-2.5">
        <h2 className="font-display text-[22px] font-semibold text-text">Confidence Analysis</h2>
        <span className="font-arabic text-base text-text-muted" lang="ar">تحليل الثقة</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-7 items-start mt-4">
        <div className="w-full max-w-[340px] h-[300px] mx-auto lg:mx-0" role="img" aria-label={`Radar chart: Ingredients ${confidence_scores.ingredients}%, Technique ${confidence_scores.technique}%, Spicing ${confidence_scores.spicing}%, Timing ${confidence_scores.timing}%, Cultural ${confidence_scores.cultural_context}%`}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid stroke={THEME.border} />
              <PolarAngleAxis
                dataKey="axis"
                tick={{ fontSize: 12, fontFamily: "IBM Plex Sans", fill: THEME.textMuted }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                dataKey="value"
                stroke={THEME.terracottaDark}
                fill={THEME.terracotta}
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-surface-warm border border-border rounded-[10px] p-5">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 opacity-50 flex-none" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <polygon points="8,2 12,8 8,14 4,8" stroke="currentColor" strokeWidth="1" className="text-terracotta" />
              <line x1="2" y1="8" x2="4" y2="8" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
              <line x1="12" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="0.8" className="text-sand" />
            </svg>
            <p className="font-display text-[14px] font-semibold text-terracotta-dark">
              How We Reconstructed This Dish
            </p>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">
            {reconstruction_narrative}
          </p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ConfidenceChart.jsx
git commit -m "feat: update ConfidenceChart with grid layout and Sadu loom shuttle icon"
```

---

### Task 12: Delete ExampleButton Component (No Longer Used)

**Files:**
- Delete: `src/components/ExampleButton.jsx`

The new InputPanel renders example buttons inline and no longer imports ExampleButton.

- [ ] **Step 1: Delete ExampleButton.jsx**

```bash
rm src/components/ExampleButton.jsx
```

- [ ] **Step 2: Verify no imports reference it**

```bash
grep -r "ExampleButton" src/
```

Expected: No matches (InputPanel no longer imports it).

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "chore: remove unused ExampleButton component"
```

---

### Task 13: Full End-to-End Verification

**Files:** None (testing only)

- [ ] **Step 1: Start dev server and test the happy path**

Run: `npm run dev`

Test flow:
1. Landing page loads → full-screen, Sadu drift background, 96px Arabic title, mini Sadu divider
2. Click example chip → textarea fills with Arabic text, char count updates
3. Click "Reconstruct Recipe" → loading screen with phase tracker, weave bar, extraction items
4. API responds → reveal interstitial (1.5s) showing dish name + confidence band
5. Full result → two-column layout, legend bar, heritage card with scallops, confidence chart, preservation stamp
6. "Try Another" → returns to landing
7. "Copy Recipe" → copies text, shows "Copied!"

- [ ] **Step 2: Test error/fallback paths**

1. Leave API key empty → API key indicator shows "API Key Missing"
2. Click reconstruct with no key → error state → "Try Again" works
3. On loading, wait 18s → "Taking too long?" appears → clicking it shows result (skips reveal)

- [ ] **Step 3: Test with cached response**

Enter an example, wait for loading, click "Show a demo result" → result renders immediately from cached data.

- [ ] **Step 4: Commit any fixes found**

```bash
git add -A
git commit -m "fix: address issues found during end-to-end verification"
```

# WIRATHA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete React single-page app that reconstructs Saudi ancestral recipes from Arabic oral descriptions using Claude Sonnet 4 API, with confidence tagging, heritage cards, and Saudi cultural design motifs.

**Architecture:** Vite + React 18 + Tailwind CSS. Single API call to Claude with a large system prompt. All state in `useState`. Four app states: input, loading, result, error. Components in separate files following the file structure in the design spec.

**Tech Stack:** React 18, Vite 6, Tailwind CSS 3, Recharts, Claude Sonnet 4 API

**Design Spec:** `docs/superpowers/specs/2026-05-15-wiratha-app-design.md`
**System Prompt Source:** `docs/SYSTEM-PROMPT.md` (copy text between `---START---` and `---END---` markers)
**Examples Source:** `docs/EXAMPLES.md` (JavaScript constants at bottom of file)

---

## File Map

| File | Responsibility | Created in |
|------|---------------|------------|
| `index.html` | HTML shell with Google Fonts link | Task 1 |
| `package.json` | Dependencies: react, react-dom, recharts, tailwindcss, vite | Task 1 |
| `vite.config.js` | Vite config for React | Task 1 |
| `tailwind.config.js` | Custom colors, fonts, full design token system | Task 1 |
| `postcss.config.js` | Tailwind + autoprefixer | Task 1 |
| `.env` | `VITE_ANTHROPIC_API_KEY=` | Task 1 |
| `.gitignore` | node_modules, dist, .env, .superpowers | Task 1 |
| `src/index.css` | Tailwind directives + grain texture + cultural SVG patterns + custom utilities | Task 1 |
| `src/main.jsx` | React DOM render | Task 1 |
| `src/data/systemPrompt.js` | Full system prompt string from docs/SYSTEM-PROMPT.md | Task 2 |
| `src/data/examples.js` | 3 Arabic example inputs with labels | Task 2 |
| `src/data/cachedResponse.js` | One complete mock API response for fallback | Task 2 |
| `src/utils/api.js` | `reconstructRecipe(apiKey, systemPrompt, inputText)` function | Task 3 |
| `src/components/Header.jsx` | App title, Arabic subtitle, tagline | Task 4 |
| `src/components/ExampleButton.jsx` | Pill button that calls `onSelect(text)` | Task 4 |
| `src/components/ConfidenceTag.jsx` | Pill badge: confirmed/inferred/speculative | Task 4 |
| `src/components/Tooltip.jsx` | Dark tooltip with arrow, hover-triggered | Task 4 |
| `src/components/InputPanel.jsx` | Textarea, example buttons, reconstruct button, API key input | Task 5 |
| `src/components/LoadingPanel.jsx` | Original input card + timed progress messages | Task 6 |
| `src/components/ErrorState.jsx` | Error message, retry button, cached fallback button | Task 6 |
| `src/components/DishHeader.jsx` | Dish name row, region badge, summary | Task 7 |
| `src/components/RecipeCard.jsx` | Ingredients grid with tooltips, method steps with tags | Task 7 |
| `src/components/HeritageCard.jsx` | Sadu borders, Najdi motifs, clay gradient, heritage content | Task 8 |
| `src/components/ConfidenceChart.jsx` | Recharts RadarChart + reconstruction narrative | Task 9 |
| `src/components/ResultPanel.jsx` | Orchestrates DishHeader + RecipeCard + HeritageCard + ConfidenceChart + footer | Task 10 |
| `src/App.jsx` | State management, API call orchestration, state routing | Task 11 |

---

### Task 1: Project Scaffold + Tailwind Config

**Files:**
- Create: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `.env`, `.gitignore`, `src/main.jsx`, `src/index.css`

- [ ] **Step 1: Initialize Vite project**

```bash
cd /Users/fasoola/Developer/Hackathon/Wiratha
npm create vite@latest . -- --template react
```

Select: overwrite existing files if prompted. This creates `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`.

- [ ] **Step 2: Install dependencies**

```bash
npm install recharts
npm install -D tailwindcss @tailwindcss/vite
```

- [ ] **Step 3: Configure Vite for Tailwind**

Replace `vite.config.js`:

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

- [ ] **Step 4: Write `src/index.css` with Tailwind directives and cultural design tokens**

Replace `src/index.css` with Tailwind v4 import, custom theme (all colors, fonts, shadows from design spec), grain texture overlay, Sadu weaving border classes, Najdi triangle motif classes, and custom utility classes for cultural elements. This is the single source of truth for all visual design tokens.

The file must include:
- `@import "tailwindcss"` directive
- `@theme` block with all color tokens, font families (Playfair Display, IBM Plex Sans, Noto Naskh Arabic, IBM Plex Mono), and custom shadow values
- Grain texture as a `body::after` pseudo-element using SVG noise filter at 3.5% opacity
- `.sadu-border-top` and `.sadu-border-bottom` classes using inline SVG background-image with repeating diamond pattern in sadu-red (#8B2500), terracotta (#C2703E), sand (#D4A76A) on sadu-dark (#3D1C0A)
- `.najdi-divider` class with SVG triangle pattern inspired by Najdi mud-brick ventilation cutouts
- `.heritage-bg` class with the clay-wall gradient: `linear-gradient(135deg, #F5EDE4 0%, #EDE3D5 25%, #F0E6D8 50%, #EBE0D0 75%, #F3EBDF 100%)`
- `.najdi-scallop-top` class for the inverted triangle scalloped edge on heritage card
- `.sadu-divider` class for the thin weaving pattern divider used inside heritage card
- `.najdi-watermark` class for the faded triangle watermark in heritage card corner
- Warm shadow utility: `shadow-warm` using `0 4px 24px rgba(181, 101, 43, 0.1)`
- Fade-in animation keyframes and `.fade-in` utility class for result section staggering
- All button transition utilities

Reference the design spec color table (lines 128-155) and the Cultural Design Elements section (lines 177-191) for exact values.

- [ ] **Step 5: Update `index.html`**

Replace the `<head>` content to add Google Fonts link and set page title:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>WIRATHA — وراثة</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Write `src/main.jsx`**

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- [ ] **Step 7: Create `.env` and `.gitignore`**

`.env`:
```
VITE_ANTHROPIC_API_KEY=
```

`.gitignore`:
```
node_modules
dist
.env
.superpowers
.DS_Store
```

- [ ] **Step 8: Write a stub `src/App.jsx` and verify the dev server starts**

```jsx
export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <div className="h-1 bg-gradient-to-r from-terracotta-dark via-terracotta to-terracotta-light" />
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
        <h1 className="font-display text-[56px] font-bold tracking-[6px] text-text">
          WIRATHA
        </h1>
        <p className="font-arabic text-[28px] font-semibold text-terracotta mt-1">
          وراثة
        </p>
        <p className="text-text-secondary mt-3">Scaffold working</p>
      </div>
    </div>
  );
}
```

Run: `npm run dev`
Expected: Browser shows "WIRATHA" in Playfair Display with وراثة in terracotta below, warm white background, terracotta gradient bar at top, grain texture visible.

- [ ] **Step 9: Commit**

```bash
git init
git add -A
git commit -m "feat: scaffold Vite + React + Tailwind with Saudi heritage design tokens"
```

---

### Task 2: Data Files (System Prompt, Examples, Cached Response)

**Files:**
- Create: `src/data/systemPrompt.js`, `src/data/examples.js`, `src/data/cachedResponse.js`

- [ ] **Step 1: Create `src/data/systemPrompt.js`**

Copy the full system prompt from `docs/SYSTEM-PROMPT.md` -- everything between the `---START---` and `---END---` markers (lines 12-200). Export as a template literal string:

```javascript
export const SYSTEM_PROMPT = `You are WIRATHA, a Saudi culinary heritage reconstruction specialist...
<copy the entire prompt text here>
...`;
```

This is a large string (~4KB). Copy it verbatim from the docs file. Do not summarize or abbreviate.

- [ ] **Step 2: Create `src/data/examples.js`**

Copy from `docs/EXAMPLES.md` lines 163-182:

```javascript
export const EXAMPLES = [
  {
    id: "hasawi-eid",
    label: "Hasawi Eid Dish",
    label_arabic: "أكلة عيد حساوية",
    text: `جدتي كانت تسوي أكلة رز لعيد. هي من الأحساء. الرز كان أصفر، أتوقع زعفران أو كركم. واللحم غنم، دايم غنم، مقطع قطع كبيرة مع العظم. تطبخه على نار هادية وااايد، لين قاع القدر يصير محمر ومقرمش، كنا نتهاوش عليه. وتحط شي حامض... ليمون يابس أتوقع. وعندها خلطة بهارات تسويها بنفسها بس عمري ما عرفت ايش فيها. تقدمه على صينية كبيرة مدورة وفوقه لوز وزبيب.`,
  },
  {
    id: "hejazi-breakfast",
    label: "Hejazi Breakfast",
    label_arabic: "فطور حجازي",
    text: `أمي كانت تسوي لنا فطور أيام الجمعة. كانت تاخذ فول وتنقعه من الليل وبعدين تطبخه لين يستوي ويصير طري. تحط عليه زيت زيتون كثير وليمون وكمون. وأحياناً تحط بيض فوقه. والخبز كان عادي من الفرن اللي جنب البيت. كانت ريحتها تملا البيت الصبح.`,
  },
  {
    id: "asiri-dessert",
    label: "Asiri Heritage Dessert",
    label_arabic: "حلا عسيري تراثي",
    text: `فيه أكلة كانت ستي تسويها، ما أعرف اسمها. كانت تاخذ خبز يابس وتفتته وتحط عليه سمن بلدي وعسل وموز. تخلطهم مع بعض وتعجنهم بيدها لين يصير مثل العجينة. أتذكر كانت حلوة وثقيلة وكنا ناكلها بعد الغدا. ما أدري إذا كانت تحط تمر بعد ولا لا.`,
  },
];
```

- [ ] **Step 3: Create `src/data/cachedResponse.js`**

Create a complete, realistic mock API response that matches the JSON schema from the design spec (lines 72-84). This serves as the demo fallback. Use Example 1 (Hasawi Eid Dish) as the input context. The response must include all required fields: `dish_name`, `region`, `historical_period`, `summary`, `parsed_input` (with confirmed, inferred, and speculative elements), `recipe` (with 6+ ingredients and 6+ steps, each with confidence tags), `heritage_card` (with occasions, cultural_context, ingredient_provenance, nutrition), `confidence_scores` (5 axes, values 0-100), and `reconstruction_narrative`.

Export as `export const CACHED_RESPONSE = { ... };`

This should be a ~200-line JSON object. Generate realistic content -- it will be shown during the live demo if the API fails.

- [ ] **Step 4: Commit**

```bash
git add src/data/
git commit -m "feat: add system prompt, example inputs, and cached response data"
```

---

### Task 3: API Utility

**Files:**
- Create: `src/utils/api.js`

- [ ] **Step 1: Write the `reconstructRecipe` function**

```javascript
export async function reconstructRecipe(apiKey, systemPrompt, inputText) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        system: systemPrompt,
        messages: [{ role: "user", content: inputText }],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("The AI is busy right now. Please try again in a moment.");
      }
      throw new Error(`Request failed (${response.status}). Please try again.`);
    }

    const data = await response.json();
    const text = data.content[0].text;

    const clean = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();

    try {
      return JSON.parse(clean);
    } catch {
      return { _raw: true, text };
    }
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/utils/api.js
git commit -m "feat: add Claude API utility with timeout and error handling"
```

---

### Task 4: Shared UI Components (Header, ExampleButton, ConfidenceTag, Tooltip)

**Files:**
- Create: `src/components/Header.jsx`, `src/components/ExampleButton.jsx`, `src/components/ConfidenceTag.jsx`, `src/components/Tooltip.jsx`

- [ ] **Step 1: Write `src/components/Header.jsx`**

Centered header with:
- WIRATHA in `font-display text-[56px] font-bold tracking-[6px]`
- وراثة in `font-arabic text-[28px] font-semibold text-terracotta`
- Tagline "Culinary Heritage Resurrector" in `text-[15px] text-text-secondary`
- Bottom divider: the geometric-divider-accent SVG pattern class from index.css

Props: none.

- [ ] **Step 2: Write `src/components/ExampleButton.jsx`**

Props: `{ label, onSelect }`

Pill button: `border border-border rounded-full px-[18px] py-[7px] font-arabic text-[13px] text-text-secondary hover:border-terracotta hover:text-terracotta hover:bg-terracotta/[0.04] transition-all duration-200 cursor-pointer`

onClick calls `onSelect()`.

- [ ] **Step 3: Write `src/components/ConfidenceTag.jsx`**

Props: `{ level }` where level is `"confirmed"` | `"inferred"` | `"speculative"`

Renders a pill span. Use a lookup object for styles:
- confirmed: `bg-confirmed-bg text-[#16a34a]`
- inferred: `bg-inferred-bg text-[#d97706]`
- speculative: `bg-speculative-bg text-[#dc2626]`

Base classes: `inline-block px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium`

Text content is the level string itself.

- [ ] **Step 4: Write `src/components/Tooltip.jsx`**

Props: `{ text, children }`

Wrapper component. On hover, shows a tooltip positioned above the children.

Structure:
- Outer `div` with `relative` and `group` classes
- `{children}` rendered directly
- Tooltip `div` with classes: `absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-text text-white px-3 py-2 rounded-lg text-xs leading-relaxed max-w-[260px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 pointer-events-none`
- Arrow: `div` with `absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-text`

Only render the tooltip markup if `text` is truthy.

- [ ] **Step 5: Verify components render**

Temporarily import all four into App.jsx and render them to verify they display correctly. Check that fonts load, colors match, tooltip appears on hover.

- [ ] **Step 6: Commit**

```bash
git add src/components/Header.jsx src/components/ExampleButton.jsx src/components/ConfidenceTag.jsx src/components/Tooltip.jsx
git commit -m "feat: add shared UI components (Header, ExampleButton, ConfidenceTag, Tooltip)"
```

---

### Task 5: InputPanel Component

**Files:**
- Create: `src/components/InputPanel.jsx`

- [ ] **Step 1: Write `src/components/InputPanel.jsx`**

Props: `{ inputText, onInputChange, onReconstruct, apiKey, onApiKeyChange, disabled }`

Layout: `max-w-[640px] mx-auto` centered.

Contains:
1. **Description text** -- centered, `text-[15px] text-text-secondary leading-relaxed max-w-[540px] mx-auto mb-8`
   Content: "Describe a dish from memory -- fragmented, incomplete, in any Arabic dialect. Our AI will reconstruct the full recipe and preserve its heritage."

2. **Textarea** -- `w-full min-h-[180px] p-5 border border-border rounded-xl bg-surface font-arabic text-[17px] leading-[2] text-text shadow-warm focus:border-terracotta focus:ring-3 focus:ring-terracotta/10 outline-none transition-all duration-200 resize-y`
   Attributes: `dir="rtl"`, `placeholder="اكتب وصف الأكلة هنا..."`
   Value bound to `inputText`, onChange calls `onInputChange`.

3. **Example buttons row** -- `flex gap-2 justify-center flex-wrap mt-4 mb-5`
   Import `EXAMPLES` from `../data/examples.js` and `ExampleButton` component.
   Map over EXAMPLES, rendering `<ExampleButton label={ex.label_arabic} onSelect={() => onInputChange(ex.text)} />` for each.

4. **Reconstruct button** -- `w-full py-4 bg-terracotta text-white rounded-xl font-sans text-base font-semibold tracking-wide cursor-pointer transition-all duration-200 hover:bg-terracotta-dark hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none`
   Text: "Reconstruct Recipe"
   Disabled when `inputText.length < 20` or `disabled` prop is true or `apiKey` is empty.
   onClick calls `onReconstruct`.

5. **API key section** -- below a `border-t border-border-light mt-7 pt-5` divider.
   Row: label "API KEY" in `font-mono text-[11px] text-text-muted tracking-wider` + input `flex-1 px-3 py-2 border border-border-light rounded-md font-mono text-xs text-text-secondary bg-bg outline-none focus:border-terracotta transition-colors`
   Input: `type="password"`, `placeholder="sk-ant-api03-..."`, value bound to `apiKey`, onChange calls `onApiKeyChange`.
   Hint below: `text-[11px] text-text-muted mt-1.5` -- "Auto-loaded from environment if available"

- [ ] **Step 2: Wire into App.jsx temporarily and verify**

Import InputPanel into App.jsx. Pass the required props with local state. Verify: textarea accepts RTL Arabic input, example buttons fill the textarea, reconstruct button disables/enables correctly, API key input works.

- [ ] **Step 3: Commit**

```bash
git add src/components/InputPanel.jsx
git commit -m "feat: add InputPanel with textarea, examples, and API key input"
```

---

### Task 6: LoadingPanel + ErrorState Components

**Files:**
- Create: `src/components/LoadingPanel.jsx`, `src/components/ErrorState.jsx`

- [ ] **Step 1: Write `src/components/LoadingPanel.jsx`**

Props: `{ inputText }`

Contains:
1. **Original input card** -- `bg-bg-alt border border-border-light rounded-xl p-5 mb-8 max-w-[640px] mx-auto`
   Inside: the `inputText` rendered in `font-arabic text-[15px] text-text-secondary leading-relaxed` with `dir="rtl"`.

2. **Progress messages** -- use `useState` and `useEffect` with a 2-second interval to reveal messages one at a time.

Messages array:
```javascript
const messages = [
  "Reading the description...",
  "Extracting ingredients and techniques...",
  "Cross-referencing regional knowledge...",
  "Reconstructing the recipe...",
  "Generating heritage card...",
];
```

Use a `visibleCount` state starting at 0, incrementing every 2000ms up to `messages.length`. Map over `messages.slice(0, visibleCount)` rendering each in:
`text-center text-text-secondary italic text-[15px] animate-fade-in`

Add a pulsing dot below the last visible message: `w-2 h-2 rounded-full bg-terracotta animate-pulse mx-auto mt-4`

Clean up the interval on unmount.

- [ ] **Step 2: Write `src/components/ErrorState.jsx`**

Props: `{ message, onRetry, onShowCached, hasCached }`

Centered card: `max-w-[480px] mx-auto bg-surface border border-speculative/30 rounded-2xl p-8 text-center shadow-warm`

Contains:
1. Error message in `text-text-secondary text-[15px] leading-relaxed mb-6` -- renders the `message` prop.
2. Retry button: terracotta filled button, same style as reconstruct button but smaller. Text "Try Again". onClick calls `onRetry`.
3. Cached fallback button (only if `hasCached` is true): secondary outlined button below. Text "Show Previous Result". onClick calls `onShowCached`.

- [ ] **Step 3: Verify both render correctly**

Temporarily render LoadingPanel in App.jsx and watch messages appear one by one. Render ErrorState with mock props.

- [ ] **Step 4: Commit**

```bash
git add src/components/LoadingPanel.jsx src/components/ErrorState.jsx
git commit -m "feat: add LoadingPanel with timed messages and ErrorState with cached fallback"
```

---

### Task 7: DishHeader + RecipeCard Components

**Files:**
- Create: `src/components/DishHeader.jsx`, `src/components/RecipeCard.jsx`

- [ ] **Step 1: Write `src/components/DishHeader.jsx`**

Props: `{ result }`

Reads from `result`: `dish_name`, `region`, `historical_period`, `summary`.

White card: `bg-surface border border-border rounded-2xl p-8 shadow-warm relative overflow-hidden`

Top gradient border (pseudo-element via a child div): `absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-clay-deep via-terracotta to-sand`

Content:
1. Dish name row: `flex items-baseline gap-4 flex-wrap`
   - Arabic name: `font-arabic text-[34px] font-bold text-text` with `dir="rtl"`
   - English name: `font-display text-2xl font-semibold text-text-secondary`
2. Region badge: `inline-flex items-center gap-1.5 px-3.5 py-1 bg-sage/[0.08] border border-sage/20 rounded-full font-mono text-xs font-medium text-sage mt-3`
   - Small dot: `w-1.5 h-1.5 rounded-full bg-sage`
   - Text: `result.region.name`
3. Summary: `mt-4 text-[15px] text-text-secondary leading-relaxed`

- [ ] **Step 2: Write `src/components/RecipeCard.jsx`**

Props: `{ result }`

Reads from `result`: `recipe` (servings, prep_time, cook_time, ingredients, steps).

White card: `bg-surface border border-border rounded-2xl p-8 shadow-warm`

Contains:
1. **Heading** -- "Reconstructed Recipe" in `font-display text-[22px] font-semibold`
2. **Meta row** -- `flex gap-5 mt-3 mb-5 font-mono text-xs text-text-muted`
   Renders: "Serves {servings}", "Prep: {prep_time}", "Cook: {cook_time}"

3. **Section label** "INGREDIENTS" -- `font-mono text-[11px] font-medium tracking-[2px] uppercase text-terracotta py-4`

4. **Ingredients grid** -- `grid grid-cols-2 gap-2 mb-6`
   Each ingredient renders inside a `Tooltip` wrapper (passing `ingredient.reasoning` as `text`):
   - Outer: `flex items-center gap-2.5 p-2.5 px-3.5 rounded-lg bg-bg border border-border-light hover:border-border hover:shadow-sm transition-all duration-150`
   - Confidence dot: `w-2 h-2 rounded-full shrink-0` + ring shadow. Use a lookup: confirmed -> `bg-confirmed shadow-[0_0_0_2px_var(--color-confirmed-bg)]`, etc.
   - Names column: English in `text-sm font-medium text-text`, Arabic in `font-arabic text-[13px] text-text-muted` with `dir="rtl"`
   - Quantity: `font-mono text-xs text-text-muted whitespace-nowrap ml-auto`

5. **Najdi divider** -- render a `div` with the `najdi-divider` CSS class from index.css.

6. **Section label** "METHOD"

7. **Steps list** -- each step:
   - Outer: `flex gap-4 py-3.5 border-b border-border-light last:border-b-0`
   - Step number: `font-display text-xl font-semibold text-terracotta min-w-[28px]`
   - Content: step instruction in `text-[15px] text-text leading-relaxed`, then `<ConfidenceTag level={step.confidence} />` below

- [ ] **Step 3: Verify with cached response data**

Import `CACHED_RESPONSE` from data, pass to both components, verify they render correctly with all data populated.

- [ ] **Step 4: Commit**

```bash
git add src/components/DishHeader.jsx src/components/RecipeCard.jsx
git commit -m "feat: add DishHeader and RecipeCard with confidence visualization"
```

---

### Task 8: HeritageCard Component

**Files:**
- Create: `src/components/HeritageCard.jsx`

This is the showpiece component with Sadu weaving borders and Najdi architectural motifs.

- [ ] **Step 1: Write `src/components/HeritageCard.jsx`**

Props: `{ result }`

Reads from `result`: `heritage_card` (dish_origin, occasions, cultural_context, ingredient_provenance, nutrition_per_serving).

Structure (outermost to innermost):
1. **Wrapper** -- `mt-6`
2. **Sadu top border** -- `div` with `sadu-border-top` CSS class (from index.css, renders the repeating diamond SVG pattern)
3. **Main card** -- `border-2 border-sand overflow-hidden` (no border-radius -- the Sadu borders have radius)
4. **Header bar** -- `bg-clay-deep relative` with height for the Najdi scallop pattern
   - Title "Heritage Card" centered in `font-display text-[13px] tracking-[3px] uppercase text-sand`
   - Najdi scallop at the bottom edge using the `najdi-scallop-top` CSS class
5. **Card body** -- `heritage-bg p-8 pt-6 relative`
   - Najdi watermark in corner using `najdi-watermark` CSS class
   - Arabic heading `بطاقة التراث` in `font-arabic text-2xl font-bold text-clay-deep`
   - English subheading in `font-arabic text-xl font-semibold text-clay`
   - Sadu divider using `sadu-divider` CSS class (with negative horizontal margins to span full width)
   - 2-column grid: `grid grid-cols-2 gap-6`

6. **Grid fields**, each with:
   - Label: `font-mono text-[10px] font-medium tracking-[2px] uppercase text-clay pb-1 mb-2 border-b border-clay/15`
   - Content varies per field

7. **Field: Region** (col 1) -- `heritage_card.dish_origin` as bold text + description from `result.region.description`
8. **Field: Occasions** (col 2) -- flex-wrap row of occasion pill tags: `px-3.5 py-1 bg-sadu-red/[0.06] border border-sadu-red/[0.12] rounded-md text-[13px] text-clay-deep font-medium`
9. **Field: Cultural Context** (full width, `col-span-2`) -- paragraph text
10. **Field: Ingredient Provenance** (col 1) -- iterate `Object.entries(heritage_card.ingredient_provenance)`, render each as name (bold) + origin text, separated by bottom borders
11. **Field: Nutrition** (col 2) -- 4-column strip with `bg-white/50 rounded-lg border border-clay/[0.12]` containing: calories, protein, carbs, fat. Values in `font-display text-xl font-semibold text-clay-deep`, labels in `font-mono text-[10px] tracking-wider uppercase text-clay`

12. **Bottom pattern** -- `bg-clay-deep relative` with inverted Najdi scallop at top + thin Sadu line at bottom
13. **Sadu bottom border** -- `div` with `sadu-border-bottom` CSS class

- [ ] **Step 2: Verify with cached response data**

Render HeritageCard with `CACHED_RESPONSE` and verify: Sadu borders display, Najdi scallop edges render, clay gradient background visible, all content fields populated.

- [ ] **Step 3: Commit**

```bash
git add src/components/HeritageCard.jsx
git commit -m "feat: add HeritageCard with Sadu weaving borders and Najdi motifs"
```

---

### Task 9: ConfidenceChart Component

**Files:**
- Create: `src/components/ConfidenceChart.jsx`

- [ ] **Step 1: Write `src/components/ConfidenceChart.jsx`**

Props: `{ result }`

Reads from `result`: `confidence_scores` (ingredients, technique, spicing, timing, cultural_context) and `reconstruction_narrative`.

White card: `bg-surface border border-border rounded-2xl p-8 shadow-warm`

Contains:
1. **Heading** -- "Confidence Analysis" in `font-display text-[22px] font-semibold`

2. **Radar chart** -- centered, 320px wide. Import from Recharts:
   ```javascript
   import {
     RadarChart, PolarGrid, PolarAngleAxis,
     PolarRadiusAxis, Radar, ResponsiveContainer,
   } from "recharts";
   ```

   Transform `confidence_scores` into chart data:
   ```javascript
   const chartData = [
     { axis: "Ingredients", value: confidence_scores.ingredients },
     { axis: "Technique", value: confidence_scores.technique },
     { axis: "Spicing", value: confidence_scores.spicing },
     { axis: "Timing", value: confidence_scores.timing },
     { axis: "Cultural Context", value: confidence_scores.cultural_context },
   ];
   ```

   Render:
   ```jsx
   <div className="w-[320px] h-[280px] mx-auto my-4">
     <ResponsiveContainer width="100%" height="100%">
       <RadarChart data={chartData}>
         <PolarGrid stroke="#D4C5B2" />
         <PolarAngleAxis
           dataKey="axis"
           tick={{ fontSize: 12, fontFamily: "IBM Plex Sans", fill: "#78786E" }}
         />
         <PolarRadiusAxis
           angle={90}
           domain={[0, 100]}
           tick={false}
           axisLine={false}
         />
         <Radar
           dataKey="value"
           stroke="#C2703E"
           fill="#C2703E"
           fillOpacity={0.2}
           strokeWidth={2}
         />
       </RadarChart>
     </ResponsiveContainer>
   </div>
   ```

3. **Reconstruction narrative** -- blockquote style:
   - Outer: `mt-5 pl-6 py-5 pr-6 border-l-[3px] border-terracotta bg-terracotta/[0.03] rounded-r-xl`
   - Heading: "How We Reconstructed This Dish" in `font-display text-[15px] font-semibold text-terracotta mb-2`
   - Body: `result.reconstruction_narrative` in `text-sm text-text-secondary leading-relaxed`

- [ ] **Step 2: Verify with cached response data**

Render the chart, verify: 5 axes labeled, terracotta fill area, grid lines in warm color, narrative block below.

- [ ] **Step 3: Commit**

```bash
git add src/components/ConfidenceChart.jsx
git commit -m "feat: add ConfidenceChart with Recharts radar and narrative"
```

---

### Task 10: ResultPanel Component

**Files:**
- Create: `src/components/ResultPanel.jsx`

- [ ] **Step 1: Write `src/components/ResultPanel.jsx`**

Props: `{ result, onTryAnother }`

Orchestrates all result sub-components with staggered fade-in animation and footer actions.

Contains:
1. **Confidence legend** -- centered flex row: `flex gap-5 justify-center py-3 my-3`
   Three items, each: `flex items-center gap-1.5 font-mono text-[11px] text-text-muted`
   Each has a colored dot (8px, same style as ingredient dots) + label text ("Confirmed", "Inferred", "Speculative").

2. **DishHeader** -- `<DishHeader result={result} />`
3. **RecipeCard** -- `<RecipeCard result={result} />`
4. **HeritageCard** -- `<HeritageCard result={result} />`
5. **ConfidenceChart** -- `<ConfidenceChart result={result} />`

Wrap components 2-5 in a `space-y-6` container. Apply staggered fade-in: each component gets a wrapper div with `animate-fade-in` and increasing `animation-delay` (0ms, 150ms, 300ms, 450ms). Use inline style for the delay: `style={{ animationDelay: "150ms" }}` etc. Set `animation-fill-mode: both` in the CSS animation to keep them hidden until their delay.

6. **Footer actions** -- `flex gap-3 justify-center mt-10 mb-16`
   - "Try Another" button: `px-7 py-3 border border-border rounded-xl bg-surface text-text-secondary font-sans text-sm font-medium hover:border-terracotta hover:text-terracotta transition-all duration-200 cursor-pointer`
     onClick calls `onTryAnother`.
   - "Copy Recipe" button: `px-7 py-3 bg-terracotta text-white rounded-xl font-sans text-sm font-medium hover:bg-terracotta-dark transition-all duration-200 cursor-pointer`
     onClick: build a plain-text recipe string from `result.recipe` (ingredients + steps, no confidence tags), copy to clipboard via `navigator.clipboard.writeText()`, then briefly change button text to "Copied!" for 2 seconds.

- [ ] **Step 2: Verify full result rendering**

Wire ResultPanel into App.jsx with `CACHED_RESPONSE`. Verify: all four sections render in sequence with staggered animation, Try Another resets, Copy Recipe copies text.

- [ ] **Step 3: Commit**

```bash
git add src/components/ResultPanel.jsx
git commit -m "feat: add ResultPanel orchestrating all result sections with staggered reveal"
```

---

### Task 11: App.jsx -- Full State Machine

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Write the complete `src/App.jsx`**

This is the root component that owns all state and orchestrates the four app states.

State variables (all `useState`):
```javascript
const [appState, setAppState] = useState("input");
const [inputText, setInputText] = useState("");
const [result, setResult] = useState(null);
const [error, setError] = useState(null);
const [cachedResult, setCachedResult] = useState(null);
const [apiKey, setApiKey] = useState(import.meta.env.VITE_ANTHROPIC_API_KEY || "");
```

Imports: all components, `SYSTEM_PROMPT`, `CACHED_RESPONSE`, `reconstructRecipe`.

Functions:

**`handleReconstruct`** -- async function:
1. Set `appState` to `"loading"`
2. Set `error` to `null`
3. Try: call `reconstructRecipe(apiKey, SYSTEM_PROMPT, inputText)`
4. On success: set `result` to the response, set `cachedResult` to the response, set `appState` to `"result"`
5. On error: set `error` to `err.message`, set `appState` to `"error"`

**`handleTryAnother`**:
1. Set `appState` to `"input"`
2. Set `inputText` to `""`
3. Set `result` to `null`

**`handleRetry`**:
1. Call `handleReconstruct()`

**`handleShowCached`**:
1. Set `result` to `cachedResult`
2. Set `appState` to `"result"`

Render structure:
```jsx
<div className="min-h-screen bg-bg relative">
  <div className="h-1 bg-gradient-to-r from-terracotta-dark via-terracotta to-terracotta-light" />
  <div className="max-w-4xl mx-auto px-6 pb-12">
    <Header />

    {appState === "input" && (
      <InputPanel
        inputText={inputText}
        onInputChange={setInputText}
        onReconstruct={handleReconstruct}
        apiKey={apiKey}
        onApiKeyChange={setApiKey}
      />
    )}

    {appState === "loading" && (
      <LoadingPanel inputText={inputText} />
    )}

    {appState === "result" && result && (
      <ResultPanel result={result} onTryAnother={handleTryAnother} />
    )}

    {appState === "error" && (
      <ErrorState
        message={error}
        onRetry={handleRetry}
        onShowCached={handleShowCached}
        hasCached={cachedResult !== null}
      />
    )}
  </div>
</div>
```

Handle raw response fallback: if `result._raw` is true, render the raw text in a styled container instead of ResultPanel. Wrap in a `pre` with `bg-surface border border-border rounded-2xl p-8 font-arabic text-[15px] leading-relaxed whitespace-pre-wrap` and `dir="rtl"`.

- [ ] **Step 2: Full end-to-end test**

1. Run `npm run dev`
2. Verify INPUT state: header, textarea, example buttons, reconstruct button, API key input all render
3. Click an example button -- textarea fills with Arabic text
4. If API key is set: click Reconstruct, verify LOADING state shows progress messages
5. Verify RESULT state renders all four sections with confidence tags, heritage card, and radar chart
6. Click "Try Another" -- returns to INPUT state with cleared textarea
7. Test error path: use an invalid API key, verify ERROR state shows friendly message with retry button
8. If cachedResult exists, verify "Show Previous Result" button works

- [ ] **Step 3: Test with cached response fallback**

Temporarily force the error path in `handleReconstruct` to test the cached fallback flow. Verify it renders identically to a live API response.

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx
git commit -m "feat: wire up App with full state machine and API integration"
```

---

### Task 12: Final Polish + Visual QA

**Files:**
- Modify: various component files for tweaks

- [ ] **Step 1: Visual QA pass in browser**

Run `npm run dev` and check every screen:

INPUT state:
- [ ] Grain texture visible on background
- [ ] Fonts: Playfair Display on title, Noto Naskh Arabic on وراثة and textarea, IBM Plex Sans on body text
- [ ] Terracotta gradient top bar renders
- [ ] Textarea has warm shadow, terracotta focus ring on click
- [ ] Example buttons are pill-shaped, change color on hover
- [ ] Reconstruct button is disabled when textarea is empty or API key is missing
- [ ] API key section is below divider, password-masked

LOADING state:
- [ ] Original input shows in muted card
- [ ] Messages appear one by one every 2 seconds
- [ ] Pulsing dot animates below messages

RESULT state:
- [ ] DishHeader: gradient top border, Arabic name large, region badge in sage
- [ ] RecipeCard: 2-column ingredient grid, confidence dots with halos, tooltips on hover, Najdi divider between ingredients and steps, step numbers in terracotta
- [ ] HeritageCard: Sadu borders top/bottom, dark header bar with scallop edge, clay gradient background, Najdi watermark, occasion tags, nutrition strip
- [ ] ConfidenceChart: radar chart fills terracotta, 5 axes labeled, narrative blockquote
- [ ] Staggered fade-in animation on all sections
- [ ] Footer: Try Another and Copy Recipe buttons work

ERROR state:
- [ ] Friendly message, no error codes
- [ ] Retry button works
- [ ] Show Previous Result button appears only when cached result exists

- [ ] **Step 2: Fix any visual issues found**

Adjust spacing, colors, font sizes, or alignment as needed. This is the polish pass.

- [ ] **Step 3: Test the three example inputs end-to-end**

If API key is available, run all 3 examples through the full flow and verify each produces a valid rendered result. If not, verify with the cached response.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: visual QA polish pass, WIRATHA app complete"
```

---

## Self-Review Checklist

- [x] **Spec coverage:** All sections covered -- 4 app states, 12 components, API integration, cultural design elements, animations, pre-loaded data, error handling, cached fallback
- [x] **No placeholders:** Every task has concrete code or detailed implementation instructions
- [x] **Type consistency:** Props match across components (result, inputText, apiKey, etc.), function names consistent (handleReconstruct, onReconstruct)
- [x] **File paths match spec:** All files from the File Structure section (lines 88-118) are created in the plan
- [x] **Cultural elements covered:** Grain texture, Sadu borders, Najdi triangles, clay gradient, warm shadows all specified in Task 1 (CSS) and Task 8 (HeritageCard)
- [x] **No skipped requirements:** Tooltip component (Task 4), radar chart (Task 9), Copy Recipe clipboard (Task 10), cached fallback (Task 11), API key fallback (Task 5)

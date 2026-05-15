# WIRATHA App Design Spec

## Overview

WIRATHA is a single-page React web app that reconstructs lost Saudi ancestral recipes from fragmented Arabic oral descriptions. Built for the AI in Culinary Innovation Hackathon at Alfaisal University, Riyadh (2026-05-17, 6:00-9:00 PM). The app makes a single Claude Sonnet 4 API call with embedded regional culinary knowledge and renders a structured recipe with confidence tags and a cultural heritage card.

## Stack

- React 18 + Vite
- Tailwind CSS 3
- Recharts (radar chart)
- Claude Sonnet 4 API (single call, structured JSON response)
- No backend, no database, no auth, no routing

## App States

Four states managed via `useState("input")`:

1. **INPUT** -- landing screen with text input
2. **LOADING** -- cosmetic timed progress messages while API processes
3. **RESULT** -- four rendered sections from parsed JSON
4. **ERROR** -- friendly error with retry and cached fallback

## Architecture

### API Call

Single POST to `https://api.anthropic.com/v1/messages`:
- Model: `claude-sonnet-4-20250514`
- Max tokens: 4096
- System prompt from `data/systemPrompt.js` (contains Saudi regional culinary knowledge)
- User message: the Arabic text input
- Header: `anthropic-dangerous-direct-browser-access: true` (client-side, no backend)

### API Key Handling

Read from `import.meta.env.VITE_ANTHROPIC_API_KEY`. If not set, show a small input field at the bottom of the input panel. The field is pre-filled from env if available. Password-masked, monospace font.

### State Management

```javascript
const [appState, setAppState] = useState("input");
const [inputText, setInputText] = useState("");
const [result, setResult] = useState(null);
const [error, setError] = useState(null);
const [cachedResult, setCachedResult] = useState(null);
const [apiKey, setApiKey] = useState(import.meta.env.VITE_ANTHROPIC_API_KEY || "");
```

### State Transitions

```
INPUT --[click Reconstruct]--> LOADING
LOADING --[API success]--> RESULT
LOADING --[API failure]--> ERROR
RESULT --[click Try Another]--> INPUT
ERROR --[click Retry]--> LOADING
ERROR --[click Show Cached]--> RESULT (using cachedResult)
```

### Response Parsing

1. Get `data.content[0].text` from API response
2. Strip markdown fences: `text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim()`
3. `JSON.parse()` in try-catch
4. If parse fails, wrap raw text as `{ _raw: true, text }`
5. Cache every successful parse in `cachedResult`
6. 20-second timeout on the fetch call

### JSON Response Schema

The API returns a JSON object with these top-level keys:
- `dish_name` -- `{ arabic, english, transliteration }`
- `region` -- `{ name, name_arabic, description }`
- `historical_period` -- string
- `summary` -- 2-3 sentence narrative
- `parsed_input` -- `{ confirmed_elements[], inferred_elements[], speculative_elements[], identified_gaps[] }`
- `recipe` -- `{ servings, prep_time, cook_time, ingredients[], steps[] }`
- `heritage_card` -- `{ dish_origin, occasions[], cultural_context, ingredient_provenance{}, nutrition_per_serving{} }`
- `confidence_scores` -- `{ ingredients, technique, spicing, timing, cultural_context }` (each 0-100)
- `reconstruction_narrative` -- multi-sentence string

Each ingredient has: `name_arabic`, `name_english`, `quantity`, `confidence` ("confirmed"|"inferred"|"speculative"), `reasoning`.
Each step has: `step_number`, `instruction`, `confidence`, `reasoning`.

## File Structure

```
wiratha/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env                        (API key, gitignored)
└── src/
    ├── main.jsx
    ├── App.jsx                 (state management, API call, state routing)
    ├── components/
    │   ├── Header.jsx
    │   ├── InputPanel.jsx      (textarea, example buttons, reconstruct button, API key input)
    │   ├── LoadingPanel.jsx    (original input display, timed progress messages)
    │   ├── ResultPanel.jsx     (orchestrates result sub-components)
    │   ├── DishHeader.jsx      (dish name, region badge, summary)
    │   ├── RecipeCard.jsx      (ingredients grid, method steps)
    │   ├── HeritageCard.jsx    (heritage card with Sadu/Najdi motifs)
    │   ├── ConfidenceChart.jsx (Recharts radar + narrative)
    │   ├── ConfidenceTag.jsx   (pill badge: confirmed/inferred/speculative)
    │   ├── Tooltip.jsx         (custom dark tooltip with arrow)
    │   ├── ErrorState.jsx      (error message, retry, cached fallback)
    │   └── ExampleButton.jsx   (pill button that fills textarea)
    ├── data/
    │   ├── systemPrompt.js     (full system prompt string)
    │   ├── examples.js         (3 Arabic input examples with labels)
    │   └── cachedResponse.js   (one successful API response for fallback)
    └── utils/
        └── api.js              (reconstructRecipe function: fetch, parse, error handling)
```

## Visual Design

### Style: Nature Distilled + Saudi Heritage

The app feels like a cultural heritage museum piece, not a tech startup. Warm, textured, grounded in Saudi identity.

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| bg | #FAF7F2 | Warm white page background |
| bg-alt | #F5F0EB | Heritage card inner background |
| surface | #FFFFFF | Card backgrounds |
| text | #1A1A1A | Primary text |
| text-secondary | #52524E | Secondary text |
| text-muted | #78786E | Captions, labels |
| terracotta | #C2703E | Primary accent, buttons, headings |
| terracotta-light | #E8A87C | Hover states |
| terracotta-dark | #9A5A2F | Active/pressed states |
| clay | #B5652B | Heritage card accents |
| clay-deep | #8B4513 | Heritage card headings, deep accents |
| sand | #D4A76A | Heritage card border, gold accents |
| sand-light | #E8D5B7 | Light sand tones |
| sadu-red | #8B2500 | Sadu weaving pattern |
| sadu-dark | #3D1C0A | Sadu weaving pattern background |
| sage | #6B8F71 | Region badge, heritage accents |
| deep-green | #064E3B | Heritage card headings |
| gold | #B8860B | Premium/saffron accents |
| confirmed | #22C55E | Green confidence dot/tag |
| confirmed-bg | #F0FDF4 | Green tag background |
| inferred | #F59E0B | Amber confidence dot/tag |
| inferred-bg | #FFFBEB | Amber tag background |
| speculative | #EF4444 | Red confidence dot/tag |
| speculative-bg | #FEF2F2 | Red tag background |
| border | #D4C5B2 | Card borders, dividers |
| border-light | #E8E0D4 | Subtle separators |

### Typography

| Element | Font | Size | Weight | Extra |
|---------|------|------|--------|-------|
| App title | Playfair Display | 56px | 700 | letter-spacing: 6px |
| Arabic subtitle | Noto Naskh Arabic | 28px | 600 | color: terracotta |
| Dish name (Arabic) | Noto Naskh Arabic | 34px | 700 | |
| Dish name (English) | Playfair Display | 24px | 600 | |
| Section headings | Playfair Display | 22px | 600 | |
| Section labels | IBM Plex Mono | 11px | 500 | uppercase, letter-spacing: 2px |
| Body text | IBM Plex Sans | 15px | 400 | line-height: 1.6 |
| Arabic body | Noto Naskh Arabic | 17px | 400 | line-height: 2.0 |
| Confidence tags | IBM Plex Mono | 11px | 500 | pill shape |
| Quantities | IBM Plex Mono | 12px | 400 | |

Google Fonts import:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Cultural Design Elements

1. **Grain texture overlay** -- SVG noise filter at 3-4% opacity over the entire page. Adds handmade warmth.

2. **Sadu weaving borders** -- SVG repeating diamond patterns in sadu-red, terracotta, and sand on a sadu-dark background. Used as top/bottom borders on the heritage card. The pattern references traditional Bedouin textile weaving.

3. **Najdi triangle motifs** -- SVG triangular shapes inspired by the ventilation cutouts in traditional Najdi mud-brick architecture. Used as:
   - Scalloped top edge on heritage card header (inverted triangles)
   - Subtle watermark pattern in heritage card corner
   - Divider pattern between recipe sections

4. **Clay wall gradient** -- Multi-tone warm gradient on the heritage card background mimicking mud-brick wall texture.

5. **Warm shadows** -- All box-shadows use terracotta-tinted rgba (not gray). `0 4px 24px rgba(181, 101, 43, 0.1)` for cards.

### Spacing (Tailwind)

| Element | Class | Pixels |
|---------|-------|--------|
| Page max-width | max-w-4xl | 896px |
| Page horizontal padding | px-6 | 24px |
| Section vertical gap | space-y-6 | 24px |
| Card padding | p-8 | 32px |
| Card border-radius | rounded-2xl | 16px |
| Content gap | space-y-4 | 16px |
| Top accent bar | h-1 | 4px |

### Component Designs

**Header:** Centered. WIRATHA in Playfair Display 56px, وراثة in Noto Naskh Arabic 28px terracotta below, tagline in IBM Plex Sans 15px text-secondary. Subtle bottom divider.

**InputPanel:** Centered max-w-[640px]. Large RTL textarea (min-h-[180px]) with Noto Naskh Arabic, warm border, terracotta focus ring with warm shadow. Pill-shaped example buttons below in a flex row. Full-width terracotta Reconstruct button (rounded-xl, py-4). API key input below a light divider.

**LoadingPanel:** Original input displayed in a muted card at top. Centered progress messages that fade in sequentially on 2-second intervals:
1. "Reading the description..."
2. "Extracting ingredients and techniques..."
3. "Cross-referencing regional knowledge..."
4. "Reconstructing the recipe..."
5. "Generating heritage card..."
Messages are cosmetic (timed, not API-driven). Pulsing dot animation.

**DishHeader:** White card with rounded-2xl, warm shadow, gradient top border (clay-deep to terracotta to sand). Dish name in Arabic (34px) + English (24px) on same row. Region badge as a sage-colored pill. 2-3 sentence summary below.

**RecipeCard:** White card with rounded-2xl. Section labels in IBM Plex Mono uppercase. Ingredients in a 2-column grid. Each ingredient row: confidence dot (8px with colored halo) + names (English 14px + Arabic 13px) + quantity (mono 12px). Hover shows custom Tooltip with reasoning. Method steps numbered in Playfair Display terracotta, with confidence tag pills.

**HeritageCard:** The showpiece. Wrapped in Sadu weaving border strips (top and bottom). Inner card has clay-wall gradient background, no border-radius. Dark clay-deep header bar with "Heritage Card" in sand/gold. Najdi triangle scallop along top edge. Sadu divider between heading and content. 2-column grid interior with section labels. Occasion tags as subtle pills. Nutrition as a 4-column strip with Playfair Display numbers. Najdi triangle watermarks in corner.

**ConfidenceChart:** White card with rounded-2xl. Recharts RadarChart centered at 320px wide. 5 axes: Ingredients, Technique, Spicing, Timing, Cultural Context. Fill: terracotta at 20% opacity. Stroke: terracotta solid. Grid lines: border color. Below: reconstruction narrative in a terracotta-bordered blockquote.

**Tooltip:** Custom component. Dark background (#1A1A1A), white text, 8px 12px padding, rounded-lg, max-w-[260px]. Arrow pointing down. Fade-in on hover (150ms). Positioned above the trigger element.

**ConfidenceTag:** Pill badge. Three variants: confirmed (green-bg, green text), inferred (amber-bg, amber text), speculative (red-bg, red text). IBM Plex Mono 11px.

**ErrorState:** Centered card with warm red border. Friendly message (not error codes). Terracotta retry button. Secondary "Show Previous Result" button if cachedResult exists.

**Footer Actions:** Centered flex row. "Try Another" as secondary button (outlined). "Copy Recipe" as primary small button (terracotta filled).

### Animations

Minimal and purposeful:
- Page transitions: opacity fade 200ms ease
- Loading messages: staggered fade-in, 2s delay between each
- Result sections: sequential fade-in, 150ms stagger between DishHeader, RecipeCard, HeritageCard, ConfidenceChart
- Tooltips: opacity fade-in 150ms on hover
- Buttons: background-color transition 150ms, subtle translateY(-1px) on hover
- Respect `prefers-reduced-motion`

## Pre-loaded Data

### Example Inputs (3)

1. **Hasawi Eid Dish** (Easy) -- Al-Ahsa region stated, multiple ingredients, clear occasion
2. **Hejazi Breakfast** (Medium) -- no region stated, dialect/ingredients give signals
3. **Asiri Heritage Dessert** (Hard) -- very fragmented, no region, AI must infer

Full Arabic text for each is in `data/examples.js`.

### Cached Response

One successful API response stored as a JSON constant in `data/cachedResponse.js`. Used as fallback if API fails during demo. Generated during Friday prep by running Example 1 through the API.

### System Prompt

Full prompt in `data/systemPrompt.js`. Contains:
- Task instructions for WIRATHA reconstruction
- Regional culinary knowledge base (Najd, Hejaz, Asir, Al-Ahsa)
- Common spice blends and dialect translations
- Confidence tagging rules (confirmed >65%, inferred, speculative <65%)
- JSON output format instructions

## Constraints

- No backend, no database, no auth
- No routing (single-page app)
- No dark mode
- No blue/purple color schemes
- No Inter, Roboto, or Arial fonts
- No Redux, Zustand, or Context providers
- No mobile responsiveness (desktop demo at 1280px+)
- No streaming (complete response parsing)
- API key never hardcoded in source

## Success Criteria

1. Type Arabic text, click Reconstruct, see a beautifully rendered recipe with confidence tags
2. Confidence dots and tags correctly reflect the AI's certainty levels
3. Heritage card renders as a visually striking cultural artifact
4. Radar chart displays 5-axis confidence visualization
5. Example buttons fill textarea and work end-to-end
6. Cached fallback loads seamlessly if API fails
7. The whole experience feels like opening an old family recipe book, not using a tech tool

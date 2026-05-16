# WIRATHA Museum-Grade Redesign Spec

**Date:** 2026-05-16
**Goal:** Transform WIRATHA from a solid hackathon project into a museum-grade heritage experience that wins the AI in Culinary Innovation Hackathon at Alfaisal University (May 17, 6-9 PM).

## Design Tokens

All colors use OKLCH via CSS custom properties. Full token set defined in mockups (landing-v2, loading-v2, result-v2). Key additions beyond current DESIGN.md:

- `--clay-border`, `--sadu-red-subtle`, `--sadu-red-border` for heritage card internals
- `--sage-bg`, `--sage-border` for region badge
- `--border-subtle` for ingredient rows
- `--confirmed-bg/text/border`, `--inferred-bg/text/border`, `--speculative-bg/text/border` as full semantic sets
- `--surface-warm`, `--surface-extraction`, `--surface-nutrition` for contextual surfaces
- `--weave-track-bg` for the progress bar background

Sadu bands use `repeating-linear-gradient` with authentic textile color sequence: dark/red/terracotta/sand/terracotta/red/dark.

## Section 1: Landing Page

**Current state:** Header component + InputPanel as separate cards in a scrollable page.

**New state:** Single full-screen centered composition. No scrolling.

### Changes

1. **Merge Header + InputPanel into one full-screen view.** Content is vertically centered on the viewport. The `min-h-screen flex flex-col justify-center` pattern on the main container already exists; enhance it.

2. **Arabic title at 96px.** Currently 72px in Header.jsx. Scale up. Font: Noto Naskh Arabic, bold.

3. **English title below at 15px, letter-spacing 10px, uppercase.** Currently 20px tracking-[8px]. Tighten.

4. **Replace diamond divider with miniature Sadu band.** The current diamond SVG ornament becomes a 200px wide, 6px tall `repeating-linear-gradient` matching the Sadu textile pattern. CSS class: `sadu-divider-mini`.

5. **Tagline: "Preserving what grandmothers never wrote down"** replaces "Culinary Heritage Resurrector". Warmer, archival, not startup.

6. **Animated Sadu background.** Subtle geometric diamond-chain pattern at 3.5% opacity. Uses CSS `background-image` with SVG data URI. Animates via `transform: translate()` at 40s linear infinite. New CSS class: `sadu-bg-drift`.

7. **Top band: repeating-linear-gradient, 8px height.** Replaces the current tiled SVG `.sadu-header-band`. The gradient uses the authentic textile color sequence.

8. **Textarea wrapper gets Sadu accent strip (4px).** Small Sadu band at top of the textarea container.

9. **Character count shown below textarea.** `"0 / 20 min"` in mono, using `--text-muted`.

10. **Example chips: `<button>` elements, no emoji.** Remove emoji from labels. Add `min-height: 44px`, `lang="ar"`, `dir="rtl"`. Focus-visible ring.

11. **CTA button: flat terracotta, no gradient.** Current button already flat. Keep it. Ensure focus-visible + active states.

12. **API key becomes a status indicator** in the bottom-right corner. Green dot = connected. Clicking reveals an input if key is missing. `<button>` with aria-label, 44px min-height.

13. **Bottom ornament: tent-stake triangles** from Sadu vocabulary. Small inline SVGs, 5 alternating up/down triangles.

### Files Modified
- `src/components/Header.jsx` (merge into new landing composition)
- `src/components/InputPanel.jsx` (restructure, remove separate card feel)
- `src/App.jsx` (landing state layout changes)
- `src/index.css` (new Sadu classes, animations, tokens)

## Section 2: Loading Sequence

**Current state:** Breathing geometric icon + sequential bilingual text messages. Passive watching.

**New state:** Active three-layer feedback system with Sadu weaving progress bar, phase tracker, and live extraction visualization.

### Changes

1. **Input echo at top.** Shows the original Arabic text in a `<figure>/<figcaption>` container with "Original Memory" label.

2. **Phase tracker: 5 dots with connectors.** Read → Extract → Cross-ref → Rebuild → Heritage. Each dot transitions: default → active (terracotta glow ring) → done (green with inner white dot). Labels at 11px mono. `role="progressbar"` with aria attributes.

3. **Bilingual active message.** Shows current phase description in English + Arabic. `aria-live="polite"` with `aria-atomic="true"`.

4. **Sadu weaving progress bar.** Replaces the breathing animation. Full-width bar with `repeating-linear-gradient` Sadu textile pattern. Animates with `transform: scaleX()` (GPU-composited, NOT width). `transform-origin: left center`. `will-change: transform`. Easing: `cubic-bezier(0.16, 1, 0.3, 1)`. Duration matches phase timing (~12s).

5. **Extraction visualization panel.** `<ul>` of extracted elements appearing one by one with staggered CSS animations (300ms apart). Each item is a pill with confidence dot + Arabic + English label. Confidence colors from design tokens. Cosmetic during loading (pre-populated from input keyword detection). When API responds, replaced by real data.

6. **Reveal interstitial (1.5s).** After API responds and before result renders: show dish name (Arabic + English), proportional confidence band (not hero-metrics), and overall confidence percentage. Sadu loom icon (diamond chain SVG). Then fade to result page.

7. **Timing choreography:**
   - 0.0s: Show input echo
   - 0.5s: Phase 1 "Read" activates
   - 2.0s: Phase 1 done, Phase 2 "Extract" activates
   - 2.5s: Extraction items start appearing (staggered)
   - 4.0s: Phase 2 done, Phase 3 "Cross-ref" activates
   - 6.0s: Phase 3 done, Phase 4 "Rebuild" activates
   - 8.0s: Phase 4 done, Phase 5 "Heritage" activates
   - 10.0s: All phases done
   - If API responds: skip remaining phases, jump to reveal
   - If API takes >18s: show fallback button

8. **Fallback button.** `<button>` with focus-visible, 44px min-height. "Taking too long? Show a demo result."

### Keyword Detection for Cosmetic Extraction

Simple regex/includes matching on the input text to pre-populate extraction items during loading:

- Look for Arabic food keywords: رز (rice), دجاج (chicken), لحم (lamb), حامض (sour), بهارات (spices), عسل (honey), سمن (ghee), etc.
- Map to English + confidence level
- Show 4-8 items staggered during loading
- Replace entirely with real parsed_input data when API responds

### Files Modified
- `src/components/LoadingPanel.jsx` (complete rewrite)
- `src/components/RevealPanel.jsx` (new component)
- `src/index.css` (weave animation, phase dots, extraction items)
- `src/data/keywords.js` (new: Arabic keyword mapping for cosmetic extraction)
- `src/App.jsx` (add reveal state between loading and result)

## Section 3: Result Page

**Current state:** Stacked single-column layout. Recipe card → Heritage card → Confidence chart. Long scroll.

**New state:** Two-column grid layout with heritage-document aesthetic. Recipe + Heritage side by side, chart below spanning full width.

### Changes

1. **Confidence legend bar at top.** Pill-shaped bar explaining green/amber/red system. `<div role="group">` with aria-label. Shown once; every dot/tag below is self-explanatory.

2. **Dish header with Sadu accent.** Same as current DishHeader but with thin Sadu band at top. 52px Arabic dish name. Region badge uses `--sage-bg/border` tokens.

3. **Two-column grid: Recipe Card (left) + Heritage Card (right).** `grid-template-columns: 1fr 1fr` with 28px gap. Both start at top (`align-items: start`).

4. **Recipe card refinements:**
   - Bilingual section headers (Ingredients/المكونات, Method/الطريقة) with divider line
   - Ingredient rows: dot + name + qty, separated by `--border-subtle`
   - Method steps: numbered circles + text + confidence tag
   - No structural changes to data rendering, just styling updates

5. **Heritage card: square corners + Najdi scallops.** `border-radius: 0`. Clay-deep top bar with scallop edge via `clip-path: polygon(...)`. Sand border (2px). Scallop at bottom too (inverted).

6. **Heritage card headings are `<h3>`.** "Region of Origin", "Occasions", "Cultural Context", "Ingredient Provenance", "Nutrition per Serving" are all proper headings.

7. **Nutrition: asymmetric layout.** Calories displayed at 22px as primary metric. Protein/carbs/fat inline at 12px. Breaks the hero-metric grid pattern.

8. **Confidence chart section spans full width.** `grid-template-columns: 340px 1fr`. Radar chart (left, Recharts) + narrative box (right). Narrative uses Sadu loom shuttle icon (diamond with horizontal thread lines).

9. **Footer: "Preserved by WIRATHA · May 2026" stamp.** `aria-hidden="true"` (decorative). 10px mono, muted.

10. **All semantic HTML.** `<header>`, `<article>`, `<aside>`, `<section>`, `<footer>`. Heritage card uses `aria-labelledby` connected to its h2.

### Files Modified
- `src/components/ResultPanel.jsx` (two-column layout, legend bar, stamp)
- `src/components/DishHeader.jsx` (Sadu accent strip)
- `src/components/RecipeCard.jsx` (styling updates, bilingual headers)
- `src/components/HeritageCard.jsx` (square corners, scallops, h3 headings, nutrition redesign)
- `src/components/ConfidenceChart.jsx` (grid layout with narrative, new icon)
- `src/index.css` (tokens, heritage scallop clip-paths, nutrition layout)

## New Components

| Component | Purpose |
|-----------|---------|
| `RevealPanel.jsx` | 1.5s interstitial between loading and result. Shows dish name, confidence band, overall score. |

## New Data Files

| File | Purpose |
|------|---------|
| `src/data/keywords.js` | Arabic keyword → English + confidence mapping for cosmetic extraction during loading |

## CSS Architecture

All new styles go in `src/index.css`. New sections:

1. **OKLCH Token Expansion** — Add the new tokens to the `@theme` block
2. **Sadu Pattern Classes** — `.sadu-bg-drift`, `.sadu-divider-mini`, `.sadu-accent-strip`
3. **Phase Tracker** — `.phase-track`, `.phase-dot`, `.phase-connector`, `.phase-label`
4. **Weave Animation** — `.weave-progress`, `@keyframes weave-grow` (scaleX)
5. **Extraction Panel** — `.extraction-vis`, `.extracted-item`, `@keyframes item-appear`
6. **Heritage Scallops** — `.heritage-scallop-top`, `.heritage-scallop-bottom` (clip-path)
7. **Nutrition Layout** — `.nutrition-layout` (asymmetric flex)
8. **Reveal Panel** — `.confidence-band`, `.conf-segment`

## State Machine Update

Current states: `input → loading → result → error`

New states: `input → loading → reveal → result → error`

The `reveal` state is a 1.5s interstitial that shows the dish name and confidence summary from the parsed API response before transitioning to the full result.

## What NOT to Change

- API integration (works perfectly)
- System prompt (tested and reliable)
- Error handling + cached fallback (bulletproof)
- Example data + cached response
- The core data rendering logic (how ingredients, steps, heritage data maps to components)

## Risk Mitigation

- **If running behind:** Cut reveal interstitial first (go straight from loading to result). Cut extraction visualization second (show just phase tracker + weave bar). Heritage card scallops are pure CSS, so they're cheap.
- **If API breaks during redesign:** Cached response constant is untouched. Demo still works.
- **Test after each file change.** The app must be demo-able at all times.

## Audit Standards Applied

Every component in this spec has been audited against impeccable standards:
- OKLCH color system (no hardcoded hex in components)
- WCAG AA contrast on all text
- Semantic HTML with proper heading hierarchy
- `aria-label`, `aria-live`, `role` attributes where needed
- Focus-visible states on all interactives, 44px min touch targets
- GPU-composited animations only (transform, opacity)
- No banned patterns (no hero-metrics, no gradient text, no side-stripe borders)
- All decorative elements traceable to Sadu/Najdi cultural vocabulary

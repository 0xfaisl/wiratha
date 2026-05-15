# WIRATHA — Functional Specification

## Overview

WIRATHA is a single-page React web application with three states: INPUT, LOADING, and RESULT. There are no routes, no authentication, no persistent storage. The user types or pastes a description, the AI reconstructs the recipe, and the result renders on screen.

## Application States

### State 1: INPUT

The landing screen. The user sees:

1. **Header:** App name "WIRATHA" with Arabic (وراثة) and tagline "Culinary Heritage Resurrector"
2. **Description:** A 1-2 sentence explanation: "Describe a dish from memory — fragmented, incomplete, in any Arabic dialect. Our AI will reconstruct the full recipe and preserve its heritage."
3. **Text Input Area:** A large textarea (minimum 6 rows) with placeholder text in Arabic showing an example fragment. The textarea accepts Arabic input with RTL text direction.
4. **Example Buttons:** 2-3 pre-loaded example buttons below the textarea. Each button fills the textarea with a prepared Arabic input of different complexity. Labels like "Example: Hasawi Eid Dish", "Example: Hejazi Breakfast", "Example: Asiri Heritage Dish".
5. **Reconstruct Button:** Primary action button labeled "Reconstruct Recipe" or the Arabic equivalent. Disabled when textarea is empty.

### State 2: LOADING

Triggered when the user clicks Reconstruct. The screen shows:

1. **The original input text** displayed at the top (so the user can see what they submitted)
2. **A loading animation** — not a spinner. Use a progressive reveal: show status messages that update as the AI "works":
   - "Reading the description..." (0-2s)
   - "Extracting ingredients and techniques..." (2-4s)
   - "Cross-referencing regional knowledge..." (4-6s)
   - "Reconstructing the recipe..." (6-8s)
   - "Generating heritage card..." (8-10s)
3. These messages are cosmetic (timed, not tied to actual API progress) but they narrate the AI's process for the audience during a demo.

### State 3: RESULT

The reconstruction is complete. The screen shows four sections rendered from the parsed JSON response:

#### Section A: Dish Header
- Reconstructed dish name (Arabic + English transliteration)
- Region of origin badge (e.g., "Al-Ahsa" or "Najd")
- Historical period or era if identifiable
- A 1-2 sentence narrative summary of what the AI reconstructed

#### Section B: Reconstructed Recipe
- **Ingredients list:** Each ingredient shows:
  - Name (Arabic + English)
  - Quantity and unit
  - Confidence tag: green dot for CONFIRMED, amber dot for INFERRED, red dot for SPECULATIVE
  - On hover or tap: a tooltip showing the AI's reasoning for that confidence level
- **Method/Steps:** Numbered cooking steps with:
  - Clear technique instructions
  - Temperature and timing where applicable
  - Confidence tags on steps that were inferred (e.g., "slow cook for 2 hours" inferred from "she cooked it for a long time")

#### Section C: Heritage Card
A visually distinct card (different background, border treatment) containing:
- **Region:** Geographic origin with brief regional culinary context
- **Occasions:** When this dish was traditionally served (Eid, weddings, daily, etc.)
- **Cultural Context:** 2-3 sentences on the dish's role in the family/community
- **Ingredient Provenance:** Where key ingredients traditionally come from in the region
- **Nutritional Summary:** Basic macros (calories, protein, carbs, fat) per serving

#### Section D: Confidence Visualization
- **Radar chart** (Recharts) with 5 axes:
  - Ingredients (how confident the AI is in the ingredient list)
  - Technique (how confident in the cooking method)
  - Spicing (how confident in the spice blend)
  - Timing (how confident in cook times and temperatures)
  - Cultural Context (how confident in the heritage attribution)
- Each axis scored 0-100 based on the ratio of confirmed vs inferred vs speculative elements
- Below the chart: a plain-text "Reconstruction Narrative" — the AI's explanation of its reasoning process, what it confirmed, what it inferred, and why.

#### Footer Actions
- **"Try Another"** button: resets to INPUT state, clears all data
- **"Copy Recipe"** button: copies the recipe text to clipboard (plain text format)

## Component Tree

```
App
├── Header
│   ├── Logo / Title
│   └── Tagline
├── InputPanel (State 1)
│   ├── DescriptionText
│   ├── TextArea (RTL, Arabic)
│   ├── ExampleButtons
│   │   ├── ExampleButton ("Hasawi Eid Dish")
│   │   ├── ExampleButton ("Hejazi Breakfast")
│   │   └── ExampleButton ("Asiri Heritage Dish")
│   └── ReconstructButton
├── LoadingPanel (State 2)
│   ├── OriginalInput
│   └── ProgressMessages (timed sequence)
├── ResultPanel (State 3)
│   ├── DishHeader
│   │   ├── DishName
│   │   ├── RegionBadge
│   │   └── NarrativeSummary
│   ├── RecipeCard
│   │   ├── IngredientsList
│   │   │   └── IngredientItem (name, qty, confidence tag, tooltip)
│   │   └── MethodSteps
│   │       └── StepItem (instruction, confidence tag)
│   ├── HeritageCard
│   │   ├── RegionSection
│   │   ├── OccasionsSection
│   │   ├── CulturalContext
│   │   ├── IngredientProvenance
│   │   └── NutritionalSummary
│   ├── ConfidenceViz
│   │   ├── RadarChart (Recharts)
│   │   └── ReconstructionNarrative
│   └── FooterActions
│       ├── TryAnotherButton
│       └── CopyRecipeButton
└── ErrorState (if API call fails)
    ├── ErrorMessage
    ├── RetryButton
    └── CachedResultFallback (if a previous result exists)
```

## Error Handling

1. **API call fails (network error):** Show a friendly error message with a "Retry" button. If a previous successful result exists in state, offer to show that instead.

2. **JSON parsing fails:** If Claude returns something that cannot be parsed as JSON, display the raw text response in a styled container. It will still show the recipe, just without the structured rendering.

3. **Empty or very short input:** The Reconstruct button is disabled if the textarea has fewer than 20 characters. Show a subtle hint: "Please describe the dish in more detail."

4. **API rate limit:** Show "The AI is busy right now. Please try again in a moment." with a retry button.

## Interactions

- **Example button click:** Fills the textarea with the example text and auto-focuses the textarea so the user can edit it if they want.
- **Reconstruct button click:** Transitions to LOADING state, fires the Claude API call.
- **Confidence tag hover/tap:** Shows a tooltip with the AI's reasoning for that element's confidence level.
- **Try Another click:** Smooth transition back to INPUT state. Textarea is cleared.
- **Copy Recipe click:** Copies a plain-text version of the recipe (no confidence tags, just ingredients and steps) to the clipboard. Show a brief "Copied!" confirmation.

## Data Flow

```
User types Arabic text
    ↓
Click "Reconstruct"
    ↓
App sends POST to Claude API:
  - system: [SYSTEM PROMPT from SYSTEM-PROMPT.md]
  - user: [the Arabic text input]
  - model: "claude-sonnet-4-20250514"
  - max_tokens: 4096
    ↓
Claude returns JSON string
    ↓
App parses JSON into state
    ↓
React renders ResultPanel from parsed state
```

## Non-Goals (explicitly out of scope)

- Voice input / audio recording (would require Whisper integration, too complex for hackathon)
- User accounts or authentication
- Persistent storage or recipe saving
- Multi-language support (Arabic input only for the hackathon)
- Image generation of the dish
- Sharing or social features
- Mobile-responsive design (demo is on a laptop, optimize for desktop viewport)

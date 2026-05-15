# WIRATHA — Build Phases

## Timeline Overview

```
PREP (Friday + Saturday)     → Walk in with prompt, scaffold, examples ready
PHASE 1 (6:15 - 6:50)       → Scaffold + API integration (35 min)
PHASE 2 (6:50 - 7:25)       → Recipe renderer (35 min)
PHASE 3 (7:25 - 8:00)       → Heritage card + confidence chart (35 min)
PHASE 4 (8:00 - 8:30)       → Polish + loading states (30 min)
PHASE 5 (8:30 - 8:45)       → Demo rehearsal (15 min)
DEMO   (8:45 - 9:00)        → Presentation
```

## Golden Rules

1. **Working demo by 7:30.** If the recipe renders from the API call, you have a demo. Everything after is polish.
2. **Cut features, never cut quality.** A polished recipe card beats a broken recipe card + broken heritage card.
3. **Test with real input every 20 minutes.** Do not code for an hour and then discover the API response changed shape.
4. **Cache a successful response.** The moment you get one good API response, save the JSON as a constant. This is your fallback if the API fails during the demo.

## Pre-Hackathon Prep

### Friday — Prompt + Testing (Priority: CRITICAL)

| Task | Time | Done |
|------|------|------|
| Write the full system prompt (copy from SYSTEM-PROMPT.md, iterate) | 2 hours | [ ] |
| Test with Example 1 (easy — Hasawi Eid dish) | 20 min | [ ] |
| Test with Example 2 (medium — Hejazi breakfast) | 20 min | [ ] |
| Test with Example 3 (hard — Asiri dish, fragmented) | 20 min | [ ] |
| Fix prompt issues until JSON output is consistent | 1 hour | [ ] |
| Save final prompt as a .js file (export const SYSTEM_PROMPT = ...) | 10 min | [ ] |
| Save one successful JSON response as CACHED_RESPONSE constant | 10 min | [ ] |
| Prepare 3 Arabic input examples as constants | 20 min | [ ] |

### Saturday — Scaffold + Design (Priority: HIGH)

| Task | Time | Done |
|------|------|------|
| Set up Vite + React + Tailwind project (or plan Claude artifact) | 30 min | [ ] |
| Build App.jsx shell with state management (input/loading/result/error) | 30 min | [ ] |
| Build InputPanel component (textarea, example buttons, reconstruct button) | 30 min | [ ] |
| Build RecipeCard component with static mock data | 30 min | [ ] |
| Build HeritageCard component with static mock data | 30 min | [ ] |
| Style everything with Tailwind (refer to DESIGN.md) | 45 min | [ ] |
| Write demo script and rehearse once | 20 min | [ ] |
| Verify API key is accessible and working | 10 min | [ ] |

## Hackathon Day — Sunday, May 17

### Phase 1: Scaffold + API Integration (6:15 - 6:50, 35 min)

**Goal:** Type Arabic text, click Reconstruct, get JSON back from Claude, log it to console.

| Task | Time |
|------|------|
| Open pre-built project, verify it runs | 5 min |
| Wire up the Claude API call in App.jsx | 10 min |
| Connect textarea input to the API call | 5 min |
| Test with Example 1 — verify JSON response in console | 5 min |
| Parse JSON and set result state | 5 min |
| Test with Example 2 — verify parsing works | 5 min |

**CHECKPOINT:** At 6:50, paste Arabic text, click Reconstruct, see parsed JSON in console or rendered as raw text. If this does not work, debug until it does. Do not proceed to Phase 2 until this works.

**Risk:** API key issues, CORS errors, network problems.
**Mitigation:** Have the cached response ready. If API fails, load from cache and continue building the renderer.

### Phase 2: Recipe Renderer (6:50 - 7:25, 35 min)

**Goal:** The recipe card renders beautifully from the parsed API response.

| Task | Time |
|------|------|
| Connect parsed response to RecipeCard component | 5 min |
| Render dish name (Arabic + English + region badge) | 5 min |
| Render ingredients list with confidence dots | 10 min |
| Render method steps with confidence tags | 10 min |
| Test with a different input to verify variable output renders correctly | 5 min |

**CHECKPOINT:** At 7:25, the full recipe renders with confidence tags from any Arabic input. This is a demo-ready state. If time ran out here, you could still present.

### Phase 3: Heritage Card + Confidence Chart (7:25 - 8:00, 35 min)

**Goal:** Heritage card and radar chart render below the recipe.

| Task | Time |
|------|------|
| Connect heritage_card data to HeritageCard component | 5 min |
| Render region, occasions, cultural context, provenance | 10 min |
| Add Recharts RadarChart with confidence_scores data | 10 min |
| Render reconstruction narrative below the chart | 5 min |
| Test full flow end-to-end with a fresh input | 5 min |

**CHECKPOINT:** At 8:00, the complete experience works: input → recipe → heritage card → confidence chart → narrative. All sections render from any input.

### Phase 4: Polish + Loading (8:00 - 8:30, 30 min)

**Goal:** Loading state, transitions, and pre-loaded examples work smoothly.

| Task | Time |
|------|------|
| Build LoadingPanel with timed progress messages | 10 min |
| Add example buttons that fill the textarea on click | 5 min |
| Add fade-in transitions between sections | 5 min |
| Add error state with retry button and cached fallback | 5 min |
| Full flow test 3 times with different inputs | 5 min |

**If running behind:** Skip transitions, skip loading messages. A button click that shows "Loading..." and then the result is fine. Polish is expendable.

### Phase 5: Demo Rehearsal (8:30 - 8:45, 15 min)

| Task | Time |
|------|------|
| Run the full demo flow at speaking pace | 5 min |
| Identify the strongest example input for the live demo | 3 min |
| Load the backup cached response in case of API failure | 2 min |
| Close unnecessary tabs, silence phone, full screen | 2 min |
| Deep breath, drink water | 3 min |

## Dependency Map

```
SYSTEM PROMPT (must be done first)
    ↓
API INTEGRATION (depends on prompt)
    ↓
RECIPE RENDERER (depends on API response shape)
    ↓
HERITAGE CARD (depends on API response shape, independent of recipe renderer)
    ↓
CONFIDENCE CHART (depends on API response shape, independent of above)
    ↓
LOADING + POLISH (independent of all above, pure UI)
```

The prompt is the critical path. If the prompt is not producing good, parseable JSON, nothing else matters.

## Cut List (in order of what to drop if time is short)

1. ~~Fade-in transitions~~ (pure polish)
2. ~~Loading progress messages~~ (replace with simple "Loading...")
3. ~~Reconstruction narrative~~ (the chart speaks for itself)
4. ~~Radar chart~~ (confidence dots on the recipe are sufficient)
5. ~~Nutritional summary~~ (nice to have, not core)
6. NEVER cut: Recipe card with confidence tags. This is the product.

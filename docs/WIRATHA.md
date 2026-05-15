# WIRATHA (وراثة) — Project Brief

## What This Is

WIRATHA is an AI-powered web application that reconstructs lost ancestral recipes from fragmented oral descriptions. A user (typically an elder or family member) describes a dish from memory in natural Arabic — incomplete, dialect-heavy, with sensory cues instead of measurements — and the AI reconstructs a complete, validated recipe with a cultural heritage card.

## Why This Exists

Saudi Arabia is losing its culinary heritage. Ancestral recipes from Najd, Hejaz, Asir, Al-Ahsa, and the Eastern Province exist only as oral memory in the minds of grandmothers and elders. When they pass, those recipes are lost permanently. WIRATHA uses AI to capture fragmented memories and reconstruct documented recipes before it's too late.

## Context

This is being built for the **AI in Culinary Innovation Hackathon** at Alfaisal University.

- **Track:** Track 1 — AI for Open-Ended Solutions
- **Date:** Sunday, May 17, 2026, 6:00 PM – 9:00 PM
- **Location:** Culinary Innovation Lab, Alfaisal University, Riyadh
- **Build time:** ~3 hours (with pre-prepared components)
- **Demo time:** 3-4 minutes

## One-Sentence Pitch

"We are not building an AI that creates new recipes. We are building an AI that saves the ones we are about to lose forever."

## Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend | React (single JSX file or Vite app) | Fast to build, runs in browser |
| AI Engine | Claude Sonnet 4 API | Best reasoning for complex prompt chains |
| Styling | Tailwind CSS | Rapid styling without CSS files |
| Charts | Recharts | Radar charts for confidence visualization |
| Backend | None | No server, no database, no accounts. Claude API call is the only network request. |
| Deployment | Local dev server or Claude artifact | Zero deployment complexity |

## Key Design Decisions

1. **No backend.** Everything runs client-side except the Claude API call. A production version would add Supabase for archival, but for the hackathon this is unnecessary complexity.

2. **Single API call.** The entire reconstruction happens in one Claude API call with a large system prompt containing embedded domain knowledge. No multi-step chains, no orchestration. One call, one structured JSON response.

3. **Structured JSON output.** Claude returns a JSON object that the frontend parses and renders into distinct sections. This makes the UI predictable and debuggable.

4. **Confidence tagging.** Every element in the reconstruction is tagged as CONFIRMED, INFERRED, or SPECULATIVE. This is the core trust mechanism and the main technical differentiator.

5. **Heritage aesthetic.** The UI uses warm, earthy tones (terracotta, cream, sage) — not tech-blue. It should feel like a cultural artifact, not a SaaS dashboard.

## Project Structure

```
wiratha/
├── WIRATHA.md              # This file — master project brief
├── SPEC.md                 # Functional specification
├── ARCHITECTURE.md         # Technical architecture and data flow
├── SYSTEM-PROMPT.md        # The Claude system prompt with domain knowledge
├── DESIGN.md               # UI/UX design system
├── PHASES.md               # Build phases and task breakdown
├── DEMO.md                 # Demo script and presentation strategy
├── EXAMPLES.md             # Test inputs and expected outputs
└── src/                    # Source code (built during hackathon)
```

## Conventions

- American English in all code, comments, and UI labels
- No em dashes in any text
- Component names: PascalCase (InputPanel, RecipeCard, HeritageCard)
- Tailwind classes only, no custom CSS files
- All Arabic text rendered with `dir="rtl"` where appropriate
- API key passed at runtime, never committed to code

## What Success Looks Like

A judge watches the demo and thinks: "This is real. This matters. This could actually preserve Saudi culinary heritage." The emotional payload is as important as the technical execution.

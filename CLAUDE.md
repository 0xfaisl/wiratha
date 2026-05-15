# CLAUDE.md — WIRATHA Project Context for Claude Code

## Identity

This is WIRATHA (وراثة), a hackathon project for the AI in Culinary Innovation Hackathon at Alfaisal University, Riyadh. Track 1: AI for Open-Ended Solutions.

## What WIRATHA Does

Takes fragmented Arabic oral descriptions of ancestral recipes and reconstructs complete, validated recipes with confidence tags and a cultural heritage card. The AI fills knowledge gaps using embedded regional Saudi culinary knowledge.

## Stack

- React (single-page app, Vite or Claude artifact)
- Tailwind CSS (warm heritage palette, not tech-blue)
- Claude Sonnet 4 API (single API call, structured JSON response)
- Recharts (radar chart for confidence visualization)
- No backend, no database, no auth

## Key Files

Read these docs for full context before building:

| File | Purpose |
|------|---------|
| `WIRATHA.md` | Master project brief |
| `SPEC.md` | Functional specification (every screen, component, interaction) |
| `ARCHITECTURE.md` | Technical architecture, API call structure, response schema |
| `SYSTEM-PROMPT.md` | The Claude system prompt with Saudi culinary knowledge |
| `DESIGN.md` | UI design system (colors, fonts, spacing, component styles) |
| `PHASES.md` | Build phases with time allocations and checkpoints |
| `DEMO.md` | Demo script and presentation strategy |
| `EXAMPLES.md` | Test inputs in Arabic with expected outputs |
| `RISKS.md` | Risk mitigation and failure protocols |

## Conventions

- American English in all code, comments, and English-facing UI text
- No em dashes anywhere
- PascalCase component names: InputPanel, RecipeCard, HeritageCard, ConfidenceChart
- Tailwind utility classes only, no custom CSS files
- Arabic text containers use `dir="rtl"` and Noto Naskh Arabic font
- API key is never hardcoded, passed at runtime via env var or input field
- All state management via React useState, no external state libraries

## Design Palette

```
Background:     #FAF7F2 (warm white)
Text:           #1A1A1A (near-black)
Accent:         #C2703E (terracotta)
Heritage:       #6B8F71 (sage green)
Confirmed:      #22C55E (green)
Inferred:       #F59E0B (amber)
Speculative:    #EF4444 (red)
Borders:        #D4C5B2 (warm tan)
```

## Fonts

```
Headings:       Playfair Display (serif)
Body:           IBM Plex Sans
Arabic:         Noto Naskh Arabic
Mono/Tags:      IBM Plex Mono
```

## API Call Pattern

Single POST to Claude API with the system prompt from SYSTEM-PROMPT.md and user's Arabic text as the message. Response is a JSON object parsed directly by the frontend. See ARCHITECTURE.md for the full request/response structure.

## Build Priority

1. API integration (text in, JSON out)
2. Recipe card with confidence tags
3. Heritage card
4. Confidence radar chart
5. Loading animations and transitions

If running out of time, cut from the bottom. A working recipe card with confidence tags IS the product.

## Obsidian Documentation

This project is documented in the Ravyn Obsidian vault at `projects/hackathon/wiratha/` (codename: Venus).

**After completing each build phase**, update the Obsidian vault via the MCP server:

1. **Update the changelog** (`changelog/wiratha-changelog.md`): Add a dated entry for the phase with what was built, decisions made, and any deviations from the plan.
2. **Log solutions** in `runbook/` or create new notes if significant problems were solved during the phase (e.g., CORS workarounds, prompt iteration fixes, rendering issues).
3. **Update the index** (`index.md`) status field if the project status changes (planning, active, archived).

Follow the vault conventions:
- Every file has YAML frontmatter with `title`, `project: wiratha`, `date`, and `tags`
- Every content note has a `## See also` section with 2-4 wikilinks
- Wikilinks use bare filenames (e.g., `[[technical-architecture]]`, not paths)
- Tags go in frontmatter only, not inline
- No stub files with placeholder text

### Vault Structure

```
projects/hackathon/wiratha/
  index.md                          Project hub (Venus)
  architecture/
    technical-architecture.md       System design, API, state management
    functional-spec.md              Screens, components, interactions
    system-prompt.md                Claude prompt with Saudi culinary knowledge
    design-system.md                Colors, fonts, spacing, component styles
  runbook/
    build-phases.md                 Timeline and phase tasks
    demo-script.md                  Presentation script and Q&A prep
    risks.md                        Risk mitigation and pre-flight checklist
    test-examples.md                Arabic test inputs with expected outputs
  changelog/
    wiratha-changelog.md            Build log
```

## What Not To Do

- Do not add a backend or database
- Do not add user accounts or authentication
- Do not add routing (single-page app)
- Do not use dark mode
- Do not use blue/purple color schemes
- Do not use Inter, Roboto, or Arial fonts
- Do not use Redux, Zustand, or Context providers for state
- Do not add mobile responsiveness (demo is on desktop)
- Do not stream the API response (parse complete response for simplicity)

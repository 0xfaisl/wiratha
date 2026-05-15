# WIRATHA — Risk Mitigation

## Technical Risks

### RISK 1: Claude API fails during live demo
**Probability:** Medium (API reliability is high, but venue WiFi is unpredictable)
**Impact:** Critical (no demo without API response)
**Mitigation:**
- Cache one successful API response as a constant in the code during prep
- If API fails during demo, silently load the cached response
- The UI renders identically whether the data came from a live API call or a cached object
- The audience will never know unless you tell them
- **Implementation:** Save `CACHED_RESPONSE` as a JSON constant. In the error handler, call `setResult(CACHED_RESPONSE)` and proceed

### RISK 2: Venue WiFi is slow or unavailable
**Probability:** Medium
**Impact:** Critical
**Mitigation:**
- Set up a mobile hotspot as backup before the event starts
- Pre-download all npm dependencies (run `npm install` before arriving)
- The only network request during the demo is the Claude API call
- If all network fails, load cached response

### RISK 3: Claude returns malformed JSON
**Probability:** Low-Medium (depends on prompt quality)
**Impact:** High (UI cannot render structured data)
**Mitigation:**
- Strip markdown fences before parsing: `text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim()`
- Wrap JSON.parse in try-catch
- If parsing fails, show the raw text in a styled container — it will still contain the recipe, just without the structured rendering
- Add explicit instructions at the end of the system prompt: "Your entire response must be a single JSON object with no text outside it"
- Test the prompt at least 10 times before the hackathon to catch inconsistencies

### RISK 4: API response is very slow (>15 seconds)
**Probability:** Medium (depends on API load)
**Impact:** Medium (awkward pause during demo)
**Mitigation:**
- The loading animation with progress messages covers up to ~12 seconds naturally
- If it exceeds 15 seconds, continue narrating: "This is a complex reconstruction..."
- Set a 20-second timeout; if exceeded, load cached response
- Never show a spinning loader with no context — the progress messages make the wait feel intentional

### RISK 5: Laptop crashes or runs out of battery
**Probability:** Low
**Impact:** Critical
**Mitigation:**
- Bring laptop charger and plug in immediately upon arrival
- Save all project files to cloud backup (GitHub, Google Drive, or similar)
- If laptop dies, the project can be cloned and run on any machine with Node.js
- The system prompt and examples are the most critical files — back these up separately

### RISK 6: React build errors during hackathon
**Probability:** Low-Medium
**Impact:** Medium (delays build progress)
**Mitigation:**
- Build and test the scaffold BEFORE the hackathon (Saturday prep)
- If using a Claude artifact instead of Vite, there are no build steps to fail
- Keep a simple HTML+JS fallback approach in mind: a plain textarea, a fetch call, and innerHTML rendering can work in 20 minutes if React fails completely

## Presentation Risks

### RISK 7: You forget the demo script
**Probability:** Low (if rehearsed)
**Impact:** Medium
**Mitigation:**
- Practice the script 3 times out loud before the demo
- The structure is simple: Hook → Problem → Demo → Close
- If you blank, point at the screen and describe what you see. The product carries you.
- Never read from notes or a phone. It kills confidence perception instantly.

### RISK 8: A judge interrupts mid-demo
**Probability:** Medium (judges at hackathons often ask questions during demos)
**Impact:** Low
**Mitigation:**
- Pause, answer briefly (1-2 sentences), then say "Let me show you that in action" and return to the demo
- Do not get pulled into a long Q&A mid-presentation
- Save detailed answers for the Q&A period after the demo

### RISK 9: The opening hook falls flat (no hands raised)
**Probability:** Very Low (this question resonates universally)
**Impact:** Low
**Mitigation:**
- If fewer hands than expected, adjust: "Even if you did not raise your hand, you know someone. Every family has this."
- The hook is designed to be universally relatable. If it fails, move quickly to the problem statement.

### RISK 10: Another team has a similar idea
**Probability:** Low
**Impact:** Medium
**Mitigation:**
- WIRATHA's differentiators are: confidence tagging, heritage card, regional knowledge embedding, and the cultural preservation narrative
- If another team is doing recipe reconstruction, emphasize these differentiators in your demo
- Do not mention the other team or compare. Focus on your own strengths.

## Content Risks

### RISK 11: The AI produces culturally inaccurate output
**Probability:** Low-Medium (depends on prompt quality)
**Impact:** High (if a culinary judge catches an error, credibility drops)
**Mitigation:**
- The domain knowledge block in the system prompt grounds the AI in regional accuracy
- Test the prompt extensively with a Saudi person who knows traditional cooking
- If you are unsure about a specific dish's regional authenticity, verify with a quick search
- During the demo, use the example input you have tested most thoroughly
- If a judge points out an inaccuracy, acknowledge it: "That is a great catch. This is exactly why we built the confidence tagging system — elements like that would be flagged for family verification."

### RISK 12: The Arabic text rendering breaks
**Probability:** Low-Medium (RTL text rendering can be tricky)
**Impact:** Medium (visual issue, does not break functionality)
**Mitigation:**
- Test Arabic rendering early in the build process (Phase 1)
- Use `dir="rtl"` on Arabic text containers
- Use Noto Naskh Arabic font (handles Arabic scripts well)
- If Arabic rendering is problematic, show Arabic in the input and English in the output — the AI can generate both

### RISK 13: Judge asks about data privacy / recording grandmother's voice
**Probability:** Low
**Impact:** Low
**Mitigation:**
- The hackathon demo uses text input only, no audio recording
- If asked: "A production version would add voice input, and all recordings would stay on-device with the family's explicit consent. We are building a preservation tool, not a data collection tool."

## Strategic Risks

### RISK 14: Judges prioritize "fun" projects over "meaningful" ones
**Probability:** Low-Medium
**Impact:** Medium
**Mitigation:**
- WIRATHA's demo IS engaging — the live reconstruction is visually compelling
- The confidence radar chart adds visual interest
- The cultural narrative makes it memorable, not boring
- If the judging panel seems to favor flashy projects, emphasize the commercial potential (app, restaurant tool, national heritage initiative)

### RISK 15: Time runs out before the demo is complete
**Probability:** Medium (3 hours is tight)
**Impact:** Varies (depends on what is missing)
**Mitigation:**
- Follow the cut list in PHASES.md strictly
- A working recipe card with confidence tags is a complete demo
- Heritage card, radar chart, and transitions are all expendable polish
- The golden rule: working demo by 90 minutes. Everything after is polish.

## Pre-Flight Checklist (Sunday before leaving for the venue)

- [ ] System prompt file accessible (local + cloud backup)
- [ ] 3 Arabic example inputs saved (local + cloud backup)
- [ ] Cached API response saved as constant
- [ ] Laptop charged to 100%
- [ ] Laptop charger packed
- [ ] Phone charger / portable battery packed
- [ ] Mobile hotspot tested and working
- [ ] Claude API key accessible (not committed to code)
- [ ] Project runs locally with no errors
- [ ] Demo script rehearsed at least twice
- [ ] Water bottle packed
- [ ] Snack packed (do not leave venue during build time)

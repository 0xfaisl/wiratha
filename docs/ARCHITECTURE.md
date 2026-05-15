# WIRATHA — Technical Architecture

## System Design

WIRATHA is a client-side React application that makes a single API call to Claude Sonnet 4. There is no backend, no database, no middleware. The entire system is:

```
[React App] --POST--> [Claude API] --JSON--> [React App renders result]
```

This is intentional. Every layer of infrastructure removed is time saved during the hackathon build and one fewer thing that can break during the demo.

## API Integration

### Request Structure

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": API_KEY,               // Pasted at runtime, never hardcoded
    "anthropic-version": "2023-06-01",
    "anthropic-dangerous-direct-browser-access": "true"
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,               // From SYSTEM-PROMPT.md
    messages: [
      {
        role: "user",
        content: userInputText            // The Arabic description
      }
    ]
  })
});

const data = await response.json();
const jsonString = data.content[0].text;
const result = JSON.parse(jsonString);
```

### Note on Browser Access

Since this runs client-side with no backend, the `anthropic-dangerous-direct-browser-access` header is required. This is acceptable for a hackathon demo. In production, the API call would go through a server.

### Alternative: Claude-in-Claude Artifact

If building as a Claude artifact instead of a standalone app, the API call simplifies:

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      { role: "user", content: userInputText }
    ]
  })
});
```

No API key or extra headers needed — the artifact environment handles auth.

## Response Schema

Claude is instructed to return ONLY a JSON object with no preamble, no markdown fences, no explanation. The schema:

```json
{
  "dish_name": {
    "arabic": "مچبوس حساوي",
    "english": "Machboos Hasawi",
    "transliteration": "Machboos Hasawi"
  },
  "region": {
    "name": "Al-Ahsa",
    "name_arabic": "الأحساء",
    "description": "A brief description of this region's culinary identity"
  },
  "historical_period": "Traditional, pre-modern era (estimated 18th-19th century)",
  "summary": "A 2-3 sentence narrative summary of the reconstruction",

  "parsed_input": {
    "confirmed_elements": [
      {
        "element": "lamb",
        "type": "ingredient",
        "original_text": "the meat was lamb, always lamb"
      }
    ],
    "inferred_elements": [
      {
        "element": "baharat spice blend",
        "type": "spice_mix",
        "reasoning": "Unknown spice mix in Hasawi Eid context strongly suggests baharat variant",
        "confidence": 0.85
      }
    ],
    "speculative_elements": [
      {
        "element": "rose water garnish",
        "type": "garnish",
        "reasoning": "Common in celebratory Al-Ahsa dishes but not mentioned by the user",
        "confidence": 0.4
      }
    ],
    "identified_gaps": [
      "Exact spice blend composition",
      "Specific rice variety",
      "Precise cooking duration"
    ]
  },

  "recipe": {
    "servings": 6,
    "prep_time": "30 minutes",
    "cook_time": "2 hours",
    "ingredients": [
      {
        "name_arabic": "لحم غنم",
        "name_english": "Lamb (bone-in pieces)",
        "quantity": "1 kg",
        "confidence": "confirmed",
        "reasoning": "Directly stated: 'the meat was lamb, always lamb, cut in big pieces with the bone'"
      },
      {
        "name_arabic": "أرز بسمتي",
        "name_english": "Basmati rice",
        "quantity": "3 cups",
        "confidence": "inferred",
        "reasoning": "Rice is mentioned directly; basmati is the standard variety for machboos in Al-Ahsa"
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Season the lamb pieces with salt and half the spice blend. Let rest for 15 minutes.",
        "confidence": "inferred",
        "reasoning": "Pre-seasoning is standard technique for machboos; duration inferred from regional practice"
      }
    ]
  },

  "heritage_card": {
    "dish_origin": "Al-Ahsa, Eastern Province, Saudi Arabia",
    "occasions": ["Eid al-Fitr", "Eid al-Adha", "family gatherings", "Friday lunches"],
    "cultural_context": "A 2-3 sentence description of the dish's role in family and community life",
    "ingredient_provenance": {
      "saffron": "Traditionally sourced from Iran, traded through Gulf ports",
      "dried_lime": "Loomi, produced locally in the Gulf region by sun-drying limes"
    },
    "nutrition_per_serving": {
      "calories": 650,
      "protein_g": 35,
      "carbs_g": 70,
      "fat_g": 22
    }
  },

  "confidence_scores": {
    "ingredients": 78,
    "technique": 72,
    "spicing": 65,
    "timing": 55,
    "cultural_context": 82
  },

  "reconstruction_narrative": "A multi-sentence explanation of the AI's reasoning process. What it confirmed directly from the input, what it inferred from regional knowledge, what it had to speculate on, and why."
}
```

## State Management

Simple React useState. No Redux, no Zustand, no context providers. The app has three pieces of state:

```javascript
const [appState, setAppState] = useState("input");    // "input" | "loading" | "result" | "error"
const [inputText, setInputText] = useState("");         // The Arabic text input
const [result, setResult] = useState(null);             // The parsed JSON response
const [error, setError] = useState(null);               // Error message if API fails
const [cachedResult, setCachedResult] = useState(null);  // Last successful result (fallback)
```

## State Transitions

```
INPUT --[click Reconstruct]--> LOADING
LOADING --[API success]--> RESULT
LOADING --[API failure]--> ERROR
RESULT --[click Try Another]--> INPUT
ERROR --[click Retry]--> LOADING
ERROR --[click Show Cached]--> RESULT (using cachedResult)
```

## API Error Handling

```javascript
try {
  const response = await fetch(CLAUDE_API_URL, requestConfig);

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("rate_limit");
    }
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  const text = data.content[0].text;

  // Try to parse as JSON
  let parsed;
  try {
    // Strip markdown fences if Claude added them despite instructions
    const clean = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    parsed = JSON.parse(clean);
  } catch (parseErr) {
    // JSON parse failed — show raw text as fallback
    parsed = { _raw: true, text: text };
  }

  setCachedResult(parsed);  // Cache for fallback
  setResult(parsed);
  setAppState("result");

} catch (err) {
  setError(err.message);
  setAppState("error");
}
```

## Performance Considerations

- The Claude API call will take 5-15 seconds depending on input complexity and API load.
- The loading animation runs independently (timed CSS or JS) and is not tied to API response progress.
- No streaming is used for the hackathon build. A single complete response is simpler to parse and render. Streaming could be added as polish if time permits.

## File Structure (if using Vite)

```
wiratha/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx              # Root component, state management, API call
    ├── components/
    │   ├── Header.jsx
    │   ├── InputPanel.jsx
    │   ├── LoadingPanel.jsx
    │   ├── ResultPanel.jsx
    │   ├── DishHeader.jsx
    │   ├── RecipeCard.jsx
    │   ├── HeritageCard.jsx
    │   ├── ConfidenceChart.jsx
    │   ├── ErrorState.jsx
    │   └── ExampleButton.jsx
    ├── data/
    │   ├── systemPrompt.js   # The system prompt string
    │   └── examples.js       # Pre-loaded example inputs
    └── utils/
        └── api.js            # Claude API call logic
```

## File Structure (if using Claude artifact / single file)

Everything in one JSX file. Components defined as functions within the same file. System prompt and examples as constants at the top. This is simpler and faster to build but harder to maintain. For a 3-hour hackathon, this is the right tradeoff.

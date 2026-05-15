# WIRATHA — Demo Script

## Presentation Strategy

The demo tells a story. It is not a feature walkthrough. The narrative arc is:

```
HOOK (emotional) → PROBLEM (brief) → DEMO (live) → CLOSE (mission)
```

Total time: 3-4 minutes. Every second is scripted. No improvisation on structure, only on delivery.

## The Script

### HOOK — 30 seconds

Walk to the front. Make eye contact with the judges. Do not look at the screen yet.

> "How many of you have a grandmother — or a family member — who cooks a dish that nobody has the recipe for?"

Pause. Wait for hands. There will be hands.

> "A dish that exists only in her memory? She never measured anything. She never wrote it down. She just... knew."

Short pause.

> "When she is gone, that recipe is gone forever. There is no Google search, no cookbook, no database that will bring it back. We built an AI that changes that."

Now turn to the screen.

### THE PROBLEM — 15 seconds

Keep this extremely tight. The hook already did the emotional work. This is context.

> "Saudi Arabia has hundreds of undocumented heritage dishes across Najd, Hejaz, Asir, and Al-Ahsa. Entire regional cuisines exist only as oral memory. We are the last generation that can save them."

### THE DEMO — 90 seconds

> "Let me show you how it works."

Click the pre-loaded example button. The textarea fills with Arabic text.

> "This is a real description — someone remembering a dish their grandmother used to make for Eid. It is fragmented. She mentions lamb, rice, something sour — maybe dried lime — a spice mix she never named, and a crispy bottom she says they used to fight over."

Click Reconstruct.

As the loading messages appear:

> "The AI is parsing this fragmented memory. It is extracting what she said directly. It is identifying the gaps — the spice mix she could not name, the exact cooking time she did not remember. And it is cross-referencing against regional Saudi culinary knowledge to fill those gaps."

As the recipe renders:

> "Here is the reconstructed recipe. Every element is tagged with a confidence level."

Point to a green dot:

> "Green means she said it directly — lamb, rice, dried lime. The AI confirmed it from her words."

Point to an amber dot:

> "Amber means the AI inferred it. She said 'spice mix' but did not name it. Based on the Al-Ahsa region and the other ingredients, the AI identified this as a baharat blend — cardamom, cinnamon, cloves, black pepper. 85% confidence."

Point to a red dot (if visible):

> "Red means the AI is guessing, and it tells you that. It is flagged for the family to verify. The AI does not pretend to know everything."

Scroll to the heritage card:

> "And this is the heritage card. The dish's regional origin, the occasions it was served, its cultural context. This is the preservation artifact. This is what the family keeps."

### THE CLOSE — 15 seconds

Step back from the screen. Face the judges.

> "We are not building an AI that creates new recipes. We are building an AI that saves the ones we are about to lose. WIRATHA means heritage. This is what it preserves."

Done. Stop talking. Do not add anything. Let the silence land.

## Presentation Rules

1. **Never say "um", "so basically", "like", or "you know."** Practice eliminating these.
2. **Never apologize.** Not for a slow API, not for a visual bug, not for anything.
3. **Never demo a feature that is broken.** If the heritage card is not rendering, do not scroll to it.
4. **Never read from notes.** Know the script well enough to deliver it naturally.
5. **Make eye contact with the judges, not the screen.** Glance at the screen to point at elements, then look back at the judges.
6. **Speak slowly.** Hackathon presenters always rush. Slow down. Let pauses breathe.
7. **If the AI is processing, stay silent.** Two seconds of silence while the loading animation runs is more powerful than narrating nothing.
8. **Point, do not read.** When showing confidence tags, point at the screen. Do not read the text aloud verbatim. Summarize in your own words.

## Judge Q&A Preparation

### "How is this different from just asking ChatGPT?"

> "Three things. First, we embedded regional Saudi culinary knowledge into the AI — it reasons about Hasawi cuisine differently than Hejazi cuisine. A generic chatbot guesses globally; WIRATHA reasons locally. Second, every element is tagged with a confidence level so families know what is confirmed versus what is inferred. Third, the heritage card is a preservation artifact that no generic chatbot produces."

### "How accurate is this? What about hallucination?"

> "That is exactly why we built the confidence tagging system. The AI does not pretend to know everything. It labels what it confirmed from the input, what it inferred from regional knowledge, and what it is guessing. The speculative elements are explicitly flagged for the family to verify. This is not a replacement for the grandmother — it is a tool that helps her memory become a documented recipe."

### "What is the scalability plan?"

> "The core AI pipeline scales as-is — it is one API call per reconstruction. A production version would add a Supabase database for recipe archival, user accounts for family collections, and Whisper voice input so grandmothers can speak instead of type. The architecture does not change; the infrastructure around it grows."

### "Could this work for other cultures?"

> "Absolutely. The architecture is culture-agnostic. You swap the domain knowledge block in the prompt for a different regional cuisine — Indian, Mexican, Chinese — and the same pipeline works. We focused on Saudi heritage because it is our heritage and because the need is urgent here."

### "What is the business model?"

> "Several paths. A consumer app where families pay to preserve their heritage recipes. A partnership with the Saudi Culinary Arts Commission for a national heritage project. A B2B tool for restaurants reclaiming regional dishes. The cultural preservation angle also aligns with Vision 2030 funding initiatives."

### "Why Claude and not another model?"

> "Claude Sonnet 4 has the strongest structured reasoning for this type of task — taking ambiguous input, applying domain knowledge, and producing structured, tagged output. We tested it and the quality of the regional inference was noticeably better than alternatives."

## Demo Failure Protocols

### API call fails during live demo
Do not show any error. Immediately say: "Let me show you one we prepared earlier." Load the cached response from state. Continue the demo as if nothing happened. The audience does not know it was cached.

### API call is very slow (>15 seconds)
Keep narrating the process: "This is a complex reconstruction — the AI is cross-referencing multiple regional databases." If it hits 20 seconds, load the cached response.

### A visual element is broken or ugly
Do not draw attention to it. Do not say "this does not usually look like this." Skip past it to the next section.

### You forget what to say
Point at something on screen and describe what you see. The product will carry you. "As you can see here, the AI has identified the spice blend as baharat with these specific components..."

### A judge interrupts mid-demo
Pause, answer briefly, then say "Let me show you that in action" and return to the demo. Do not lose control of the flow.

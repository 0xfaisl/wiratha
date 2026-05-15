# WIRATHA — Design System

## Design Philosophy

WIRATHA should feel like opening an old family recipe book, not logging into a SaaS dashboard. The aesthetic is warm, textured, and culturally grounded. Think: a beautifully designed heritage museum exhibit, not a tech startup landing page.

Key principles:
- **Warm over cold.** Earthy tones, never tech-blue or neon.
- **Substance over decoration.** Every visual element serves the content.
- **Respect the subject.** The UI should honor the cultural weight of heritage preservation.
- **Clarity over cleverness.** The recipe and heritage card must be immediately readable.

## Color Palette

### Primary Colors
```
--color-bg:            #FAF7F2    Warm white (page background)
--color-bg-alt:        #F5F0EB    Slightly darker warm (section backgrounds)
--color-surface:       #FFFFFF    White (card backgrounds)
--color-text-primary:  #1A1A1A    Near-black (body text)
--color-text-secondary:#52524E    Warm dark gray (secondary text)
--color-text-muted:    #78786E    Muted (captions, labels)
```

### Accent Colors
```
--color-terracotta:    #C2703E    Primary accent (headings, links, interactive elements)
--color-terracotta-light: #E8A87C Light terracotta (hover states)
--color-sage:          #6B8F71    Secondary accent (heritage card accents)
--color-deep-green:    #064E3B    Dark green (heritage card headings)
--color-gold:          #B8860B    Gold (saffron references, premium feel)
```

### Confidence Tag Colors
```
--color-confirmed:     #22C55E    Green (confirmed elements)
--color-confirmed-bg:  #F0FDF4    Light green background
--color-inferred:      #F59E0B    Amber (inferred elements)
--color-inferred-bg:   #FFFBEB    Light amber background
--color-speculative:   #EF4444    Red (speculative elements)
--color-speculative-bg:#FEF2F2    Light red background
```

### Borders and Lines
```
--color-border:        #D4C5B2    Warm border (cards, dividers)
--color-border-light:  #E8E0D4    Lighter border (subtle separators)
```

## Typography

### Font Stack
```css
--font-display: 'Playfair Display', Georgia, serif;     /* Headings, dish name */
--font-body: 'IBM Plex Sans', -apple-system, sans-serif; /* Body text, UI */
--font-arabic: 'Noto Naskh Arabic', 'Traditional Arabic', serif; /* Arabic text */
--font-mono: 'IBM Plex Mono', monospace;                 /* Confidence scores */
```

Load from Google Fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=Noto+Naskh+Arabic:wght@400;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### Scale
```
App title "WIRATHA":     Playfair Display, 48px, font-weight 700
Dish name:               Playfair Display, 32px, font-weight 600
Section headings:        IBM Plex Sans, 20px, font-weight 600
Subsection headings:     IBM Plex Sans, 16px, font-weight 600
Body text:               IBM Plex Sans, 15px, font-weight 400, line-height 1.6
Arabic body text:        Noto Naskh Arabic, 16px, font-weight 400, line-height 1.8
Labels/captions:         IBM Plex Sans, 13px, font-weight 500
Confidence tags:         IBM Plex Mono, 12px, font-weight 500
```

## Spacing

Use Tailwind's spacing scale. Key values:
```
Section gap:       space-y-8 (32px)
Card padding:      p-6 (24px)
Content gap:       space-y-4 (16px)
Inner element gap: space-y-2 (8px)
Page max-width:    max-w-4xl (896px), centered
Page padding:      px-6 (24px horizontal)
```

## Component Designs

### App Shell
```
- Full viewport height, warm white background
- Content centered with max-w-4xl
- Subtle top border in terracotta (4px)
```

### Header
```
- App name "WIRATHA" in Playfair Display, large
- Arabic وراثة below in Noto Naskh Arabic, terracotta color
- Tagline in IBM Plex Sans, text-secondary color
- No logo or image needed
- Subtle bottom border
```

### Input Panel
```
- Textarea: Large, rounded-lg border, warm border color
  - RTL text direction for Arabic input
  - Font: Noto Naskh Arabic, 16px
  - Placeholder in muted color
  - Focus ring in terracotta
  - Min height: 160px
- Example buttons: Row of small outlined buttons below textarea
  - Border: terracotta, text: terracotta
  - Hover: fill terracotta, text white
  - Rounded-full pill shape
- Reconstruct button: Full width, bg-terracotta, white text
  - Large size (py-3 px-6)
  - Rounded-lg
  - Hover: darker terracotta
  - Disabled: opacity-50, cursor-not-allowed
```

### Loading Panel
```
- Original input shown in a muted card at top
- Progress messages centered, appearing one by one
- Each message fades in with a subtle animation
- Use a pulsing dot or subtle shimmer, not a spinning loader
- Messages in text-secondary, italicized
```

### Recipe Card
```
- White background card with warm border
- Rounded-xl, shadow-sm
- Heading "Reconstructed Recipe" in section heading style

Ingredient items:
  - Grid or list layout
  - Each item: name (Arabic + English), quantity, confidence dot
  - Confidence dot: small colored circle (8px) before the name
    - Green dot: confirmed
    - Amber dot: inferred
    - Red dot: speculative
  - Hover/tap on dot reveals tooltip with reasoning text

Method steps:
  - Numbered list
  - Step number in terracotta, bold
  - Instruction text in body style
  - Confidence tag as small pill badge at end of step
    - "confirmed" / "inferred" / "speculative"
    - Colored background matching confidence level
```

### Heritage Card
```
- Visually distinct from recipe card
- Background: bg-alt (#F5F0EB) or subtle gradient
- Left border: 4px solid sage green
- Rounded-xl
- Heading "Heritage Card" with a small icon or decorative element

Sections inside:
  - Region: Name + Arabic name, with brief description
  - Occasions: Tags/pills for each occasion (Eid, weddings, etc.)
  - Cultural Context: Paragraph text, slightly indented
  - Ingredient Provenance: Small list with ingredient → origin mapping
  - Nutritional Summary: Simple 4-column grid (calories, protein, carbs, fat)
```

### Confidence Radar Chart
```
- Recharts RadarChart component
- 5 axes: Ingredients, Technique, Spicing, Timing, Cultural Context
- Fill color: terracotta with 30% opacity
- Stroke: terracotta solid
- Grid lines: warm border color
- Labels in IBM Plex Sans, 13px
- Size: ~350px wide, centered
```

### Reconstruction Narrative
```
- Below the radar chart
- Styled as a blockquote or indented text block
- Left border: 3px solid terracotta
- Background: very subtle warm tint
- Text in body style, slightly smaller (14px)
- Heading: "How We Reconstructed This Dish"
```

### Error State
```
- Centered card with warm red border
- Friendly message (not technical error codes)
- Retry button in terracotta
- If cached result exists: secondary "Show Previous Result" button
```

## Animations

Keep minimal. This is a heritage tool, not a playground.

```
- Page transitions: simple fade (opacity 0→1, 200ms ease)
- Loading messages: fade in one by one (staggered 2s delay)
- Result sections: fade in sequentially (A→B→C→D, 150ms stagger)
- Confidence tooltips: fade in on hover (100ms)
- Buttons: subtle background color transition on hover (150ms)
```

## Responsive Notes

Optimize for desktop (the demo is on a laptop). Mobile responsiveness is not required for the hackathon. Target viewport: 1280px+ wide.

## Arabic Text Handling

- All Arabic text containers: `dir="rtl"` and `text-align: right`
- Font: Noto Naskh Arabic
- Slightly larger font size than English (16px vs 15px) for readability
- Line height: 1.8 for Arabic (higher than English due to diacritics)
- Mixed Arabic/English content: wrap Arabic portions in `<span dir="rtl">` elements

## Do NOT Use

- Blue color schemes (tech-startup aesthetic)
- Gradients (unless very subtle warm gradients)
- Icons from generic icon packs (use text labels instead)
- Dark mode (unnecessary complexity for hackathon)
- Animated backgrounds or particles
- Stock photography or placeholder images
- Generic sans-serif fonts (Inter, Roboto, Arial)

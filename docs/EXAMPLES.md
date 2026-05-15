# WIRATHA — Test Examples

## Example 1: Hasawi Eid Dish (Easy)

### Difficulty: Easy
Region is stated. Multiple ingredients mentioned. Occasion is clear. Several techniques described.

### Arabic Input
```
جدتي كانت تسوي أكلة رز لعيد. هي من الأحساء. الرز كان أصفر، أتوقع زعفران أو كركم. واللحم غنم، دايم غنم، مقطع قطع كبيرة مع العظم. تطبخه على نار هادية وااايد، لين قاع القدر يصير محمر ومقرمش، كنا نتهاوش عليه. وتحط شي حامض... ليمون يابس أتوقع. وعندها خلطة بهارات تسويها بنفسها بس عمري ما عرفت ايش فيها. تقدمه على صينية كبيرة مدورة وفوقه لوز وزبيب.
```

### What the AI Should Extract
**Confirmed:**
- Rice (mentioned directly)
- Lamb / mutton (mentioned directly, bone-in, large pieces)
- Yellow rice (stated)
- Saffron or turmeric (stated as possibilities)
- Dried lime / loomi (stated with uncertainty)
- Slow cooking on low heat (stated)
- Crispy bottom (described vividly)
- Served on large round tray (stated)
- Almonds and raisins topping (stated)
- Eid occasion (stated)
- Al-Ahsa region (stated)

**Should be Inferred:**
- Dish identification: Machboos Hasawi or similar Al-Ahsa rice dish
- Spice blend: Baharat variant (cardamom, cinnamon, cloves, black pepper, possibly dried coriander)
- Crispy bottom technique: Hakeek (Al-Ahsa term for tahdig)
- Cooking time: approximately 1.5-2.5 hours
- Rice type: Basmati (standard for machboos)
- Ghee/oil used for cooking (universal in this region)
- Onions (almost always present in machboos)
- Tomato or tomato paste (common in regional variants)

**Should be Speculative:**
- Rose water as garnish (common in celebratory Al-Ahsa dishes but not mentioned)
- Specific baharat proportions (custom blend, cannot determine exact ratios)

---

## Example 2: Hejazi Morning Dish (Medium)

### Difficulty: Medium
No region stated explicitly, but dialect and ingredients give strong regional signals. Less detail overall.

### Arabic Input
```
أمي كانت تسوي لنا فطور أيام الجمعة. كانت تاخذ فول وتنقعه من الليل وبعدين تطبخه لين يستوي ويصير طري. تحط عليه زيت زيتون كثير وليمون وكمون. وأحياناً تحط بيض فوقه. والخبز كان عادي من الفرن اللي جنب البيت. كانت ريحتها تملا البيت الصبح.
```

### What the AI Should Extract
**Confirmed:**
- Fava beans / foul (mentioned directly)
- Overnight soaking (stated)
- Olive oil (stated, generous amount)
- Lemon (stated)
- Cumin (stated)
- Eggs on top (mentioned as occasional)
- Friday breakfast (stated)
- Bread from local bakery (stated)

**Should be Inferred:**
- Region: Hejaz (foul medames is quintessentially Hejazi, Friday breakfast tradition, local bakery culture)
- Dish: Foul Medames
- Garlic (almost universally added to foul)
- Salt and pepper (unstated but universal)
- Tomatoes (commonly added, though not mentioned)
- Parsley as garnish (very common)
- Bread type: Tamees or similar Hejazi bakery bread

**Should be Speculative:**
- Tahini addition (some families add it, some do not)
- Chili flakes or shatta (common but not mentioned)

---

## Example 3: Asiri Heritage Dish (Hard)

### Difficulty: Hard
Very fragmented. No region stated. Unusual ingredients. The AI must infer the region from the food patterns.

### Arabic Input
```
فيه أكلة كانت ستي تسويها، ما أعرف اسمها. كانت تاخذ خبز يابس وتفتته وتحط عليه سمن بلدي وعسل وموز. تخلطهم مع بعض وتعجنهم بيدها لين يصير مثل العجينة. أتذكر كانت حلوة وثقيلة وكنا ناكلها بعد الغدا. ما أدري إذا كانت تحط تمر بعد ولا لا.
```

### What the AI Should Extract
**Confirmed:**
- Dried/stale bread, crumbled (stated)
- Local ghee / samn baladi (stated)
- Honey (stated)
- Banana (stated)
- Mixed and kneaded by hand (stated)
- Sweet and heavy/dense (stated)
- Eaten after lunch as dessert (stated)
- Possible dates (stated with uncertainty)

**Should be Inferred:**
- Region: Asir (areeka is an iconic Asiri dish using exactly these ingredients)
- Dish: Areeka (عريكة)
- Bread type: Whole wheat or millet bread (traditional Asiri bread base for areeka)
- Cream/qishta sometimes added (common variation)
- Served warm (traditional serving method)

**Should be Speculative:**
- Black seed (nigella) as garnish (some Asiri families add it)
- Specific honey type (Asiri mountain honey is traditional but not stated)
- Dates as addition (user expressed uncertainty)

---

## Example 4: Edge Case — Vague Input

### Difficulty: Edge case
Too vague to reconstruct. The AI should return a helpful error.

### Arabic Input
```
كانت أمي تسوي أكل حلو
```

### Expected Behavior
The AI should return a JSON with an error field:
```json
{
  "error": true,
  "message": "The description is too brief to reconstruct a specific recipe. Could you share more details? For example: What ingredients do you remember? How was it cooked? What did it look like? When was it served? What region was your family from?",
  "suggestions": [
    "What ingredients do you remember, even if just one or two?",
    "How was it cooked — on the stove, in the oven, mixed by hand?",
    "What occasion was it served for?",
    "What region or city was your family from?"
  ]
}
```

---

## Example 5: Edge Case — Non-Food Input

### Arabic Input
```
أبي سيارة جديدة تويوتا كامري
```

### Expected Behavior
```json
{
  "error": true,
  "message": "This does not appear to be a description of a dish or recipe. WIRATHA is designed to reconstruct heritage recipes from oral descriptions. Please describe a dish from memory — any details you remember about ingredients, cooking methods, or when it was served."
}
```

---

## Using Examples in the App

Store these as constants in the app:

```javascript
export const EXAMPLES = [
  {
    id: "hasawi-eid",
    label: "Hasawi Eid Dish",
    label_arabic: "أكلة عيد حساوية",
    text: `جدتي كانت تسوي أكلة رز لعيد. هي من الأحساء. الرز كان أصفر، أتوقع زعفران أو كركم. واللحم غنم، دايم غنم، مقطع قطع كبيرة مع العظم. تطبخه على نار هادية وااايد، لين قاع القدر يصير محمر ومقرمش، كنا نتهاوش عليه. وتحط شي حامض... ليمون يابس أتوقع. وعندها خلطة بهارات تسويها بنفسها بس عمري ما عرفت ايش فيها. تقدمه على صينية كبيرة مدورة وفوقه لوز وزبيب.`
  },
  {
    id: "hejazi-breakfast",
    label: "Hejazi Breakfast",
    label_arabic: "فطور حجازي",
    text: `أمي كانت تسوي لنا فطور أيام الجمعة. كانت تاخذ فول وتنقعه من الليل وبعدين تطبخه لين يستوي ويصير طري. تحط عليه زيت زيتون كثير وليمون وكمون. وأحياناً تحط بيض فوقه. والخبز كان عادي من الفرن اللي جنب البيت. كانت ريحتها تملا البيت الصبح.`
  },
  {
    id: "asiri-dessert",
    label: "Asiri Heritage Dessert",
    label_arabic: "حلا عسيري تراثي",
    text: `فيه أكلة كانت ستي تسويها، ما أعرف اسمها. كانت تاخذ خبز يابس وتفتته وتحط عليه سمن بلدي وعسل وموز. تخلطهم مع بعض وتعجنهم بيدها لين يصير مثل العجينة. أتذكر كانت حلوة وثقيلة وكنا ناكلها بعد الغدا. ما أدري إذا كانت تحط تمر بعد ولا لا.`
  }
];
```

## Validation Criteria

When testing, check each response for:

1. **JSON validity:** Does `JSON.parse()` succeed without errors?
2. **All required fields present:** dish_name, region, recipe, heritage_card, confidence_scores, reconstruction_narrative?
3. **Confidence tags are meaningful:** Not everything is "confirmed" (that would mean no inference happened). Not everything is "speculative" (that would mean the AI ignored the input).
4. **Regional accuracy:** Does the inferred region match the ingredients and techniques?
5. **Reasoning quality:** Do the confidence reasoning strings actually explain the logic, not just restate the label?
6. **Arabic text:** Are Arabic fields populated with actual Arabic text, not transliterations?
7. **Nutritional plausibility:** Are the calorie/macro numbers in a reasonable range for the dish type?

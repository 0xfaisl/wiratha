const HASAWI_EID = {
  dish_name: {
    arabic: "مجبوس حساوي بالغنم",
    english: "Hasawi Lamb Machboos",
    transliteration: "Machboos Hasawi bil-Ghanam",
  },
  region: {
    name: "Al-Ahsa (Eastern Province)",
    name_arabic: "الأحساء",
    description:
      "Al-Ahsa is the largest oasis region in the world and carries one of Saudi Arabia's most distinct culinary identities, shaped by Persian, Indian, and Gulf trade influences. Its cuisine centers on slow-cooked spiced rice dishes crowned with the famous hakeek crispy bottom, using locally grown Hasawi rice and prized Hasawi dates.",
  },
  historical_period: "Traditional recipe, likely pre-1970s — preserved through oral transmission across multiple generations of an Al-Ahsa family.",
  summary:
    "This is a traditional Hasawi Eid machboos: slow-cooked bone-in lamb served over saffron-tinged spiced rice, achieving the prized hakeek crispy bottom through controlled low-heat cooking. The grandmother's proprietary baharat blend, the dried lime souring agent, and the almond-and-raisin garnish all align precisely with classic Al-Ahsa celebratory rice dish traditions.",
  parsed_input: {
    confirmed_elements: [
      { element: "Eid occasion", type: "occasion", original_text: "أكلة رز لعيد" },
      { element: "Al-Ahsa region", type: "region", original_text: "هي من الأحساء" },
      { element: "Yellow rice color", type: "ingredient", original_text: "الرز كان أصفر" },
      { element: "Saffron or turmeric", type: "ingredient", original_text: "أتوقع زعفران أو كركم" },
      { element: "Lamb meat", type: "ingredient", original_text: "واللحم غنم، دايم غنم" },
      { element: "Bone-in large cuts", type: "ingredient", original_text: "مقطع قطع كبيرة مع العظم" },
      { element: "Very low and slow heat", type: "technique", original_text: "تطبخه على نار هادية وااايد" },
      { element: "Crispy rice bottom (hakeek)", type: "technique", original_text: "لين قاع القدر يصير محمر ومقرمش" },
      { element: "Sour element", type: "ingredient", original_text: "وتحط شي حامض" },
      { element: "Dried lime (loomi)", type: "ingredient", original_text: "ليمون يابس أتوقع" },
      { element: "Homemade spice blend", type: "ingredient", original_text: "وعندها خلطة بهارات تسويها بنفسها" },
      { element: "Large round serving tray", type: "serving_style", original_text: "على صينية كبيرة مدورة" },
      { element: "Almonds as garnish", type: "ingredient", original_text: "وفوقه لوز" },
      { element: "Raisins as garnish", type: "ingredient", original_text: "وزبيب" },
    ],
    inferred_elements: [
      { element: "Baharat spice blend (Al-Ahsa style)", type: "spice_mix", reasoning: "The standard foundation for machboos hasawi is a baharat blend with black pepper, cardamom, cinnamon, cloves, coriander, nutmeg, and ground dried lime.", confidence: 0.88 },
      { element: "Saffron as primary coloring agent", type: "ingredient", reasoning: "For an Eid celebratory dish in Al-Ahsa, saffron is the prestige choice. Turmeric added in smaller quantity to reinforce color.", confidence: 0.81 },
      { element: "Hakeek technique (tahdig-style)", type: "technique", reasoning: "The user described the pot bottom becoming brown and crispy — the defining characteristic of hakeek, borrowed from Persian culinary tradition.", confidence: 0.97 },
      { element: "Onion base fried in ghee", type: "ingredient", reasoning: "No Al-Ahsa machboos begins without a caramelized onion base. So fundamental it would not be mentioned from childhood memory.", confidence: 0.95 },
      { element: "Tomato in lamb broth", type: "ingredient", reasoning: "Traditional Hasawi machboos recipes incorporate tomato in the braising liquid for body and acidity.", confidence: 0.74 },
      { element: "2 to 2.5 hour cook time", type: "timing", reasoning: "Bone-in lamb with hakeek requires 1.5 hours braising plus 45-60 minutes rice steaming on very low heat.", confidence: 0.78 },
      { element: "Basmati or Hasawi red rice", type: "ingredient", reasoning: "Basmati is dominant in machboos; Hasawi red rice is the authentic regional heritage grain alternative.", confidence: 0.82 },
    ],
    speculative_elements: [
      { element: "Rosewater drizzle before serving", type: "ingredient", reasoning: "Traditional Eid finishing touch in Al-Ahsa celebratory rice dishes. User did not mention any floral element.", confidence: 0.48 },
      { element: "Whole cardamom pods in broth", type: "ingredient", reasoning: "Many Al-Ahsa cooks add whole cardamom to meat broth for floral aroma, in addition to ground baharat.", confidence: 0.55 },
      { element: "Almonds and raisins pre-fried in ghee", type: "technique", reasoning: "Traditional Al-Ahsa serving style fries garnishes briefly in ghee to intensify flavor.", confidence: 0.6 },
    ],
    identified_gaps: [
      "Exact composition of the grandmother's baharat blend",
      "Whether saffron, turmeric, or both were used",
      "Quantity of rice relative to meat",
      "Type of fat used (ghee vs. oil)",
      "Water-to-rice ratio",
    ],
  },
  recipe: {
    servings: 6,
    prep_time: "30 minutes",
    cook_time: "2 hours 30 minutes",
    ingredients: [
      { name_arabic: "لحم غنم بالعظم", name_english: "Bone-in lamb (shoulder or leg cuts)", quantity: "1.5 kg, cut into large pieces", confidence: "confirmed", reasoning: "Directly stated: lamb, always lamb, with the bone." },
      { name_arabic: "رز بسمتي", name_english: "Basmati rice", quantity: "3 cups, washed and soaked 30 min", confidence: "inferred", reasoning: "Basmati is the dominant rice in Hasawi machboos." },
      { name_arabic: "بصل", name_english: "Onion", quantity: "2 large, thinly sliced", confidence: "inferred", reasoning: "Foundational to all Hasawi machboos." },
      { name_arabic: "سمن", name_english: "Ghee", quantity: "4 tablespoons", confidence: "inferred", reasoning: "Traditional cooking fat for hakeek formation." },
      { name_arabic: "ليمون يابس", name_english: "Dried lime (loomi)", quantity: "3 whole, pierced", confidence: "confirmed", reasoning: "User said 'something sour, I think dried lime.'" },
      { name_arabic: "زعفران", name_english: "Saffron", quantity: "1/4 tsp, bloomed in warm water", confidence: "inferred", reasoning: "Prestige colorant for Eid dishes in Al-Ahsa." },
      { name_arabic: "كركم", name_english: "Turmeric", quantity: "1/2 teaspoon", confidence: "confirmed", reasoning: "User mentioned as possible colorant alongside saffron." },
      { name_arabic: "بهارات حساوية", name_english: "Al-Ahsa baharat blend", quantity: "2.5 tablespoons", confidence: "inferred", reasoning: "Reconstructed from standard Al-Ahsa baharat components." },
      { name_arabic: "طماطم", name_english: "Tomato", quantity: "2 medium, grated", confidence: "inferred", reasoning: "Standard in Hasawi machboos braising liquid." },
      { name_arabic: "لوز", name_english: "Blanched almonds", quantity: "1/3 cup", confidence: "confirmed", reasoning: "Directly stated as garnish." },
      { name_arabic: "زبيب", name_english: "Raisins", quantity: "1/3 cup", confidence: "confirmed", reasoning: "Directly stated alongside almonds." },
      { name_arabic: "ماء", name_english: "Water", quantity: "5 cups", confidence: "inferred", reasoning: "Based on standard machboos ratios." },
      { name_arabic: "ملح", name_english: "Salt", quantity: "To taste", confidence: "inferred", reasoning: "Universal, unmentioned given." },
    ],
    steps: [
      { step_number: 1, instruction: "Heat ghee in a heavy-bottomed pot. Add sliced onions and cook 15-20 minutes until deep golden-brown and caramelized.", confidence: "inferred", reasoning: "Caramelized onion base is universal to the technique." },
      { step_number: 2, instruction: "Add lamb pieces and brown on all sides, 8-10 minutes. Add grated tomato, baharat, turmeric, salt, and pierced dried limes. Stir to coat.", confidence: "inferred", reasoning: "Standard Hasawi machboos technique." },
      { step_number: 3, instruction: "Pour in 5 cups water, bring to a boil, reduce to medium-low. Cover and simmer 1 hour to 1h 20min until lamb is tender. Remove lamb, reserve broth.", confidence: "inferred", reasoning: "Low slow cooking confirmed by user. Timing reconstructed from regional norms." },
      { step_number: 4, instruction: "Measure 4.5 cups broth, add bloomed saffron. Layer drained rice in pot, pour saffron broth over rice, place lamb pieces on top.", confidence: "inferred", reasoning: "Standard one-pot machboos assembly method." },
      { step_number: 5, instruction: "Boil uncovered until broth is absorbed and steam holes appear (~12 min). Reduce to absolute lowest heat, wrap lid with towel, cover. Cook undisturbed 35-45 minutes to develop the hakeek crispy bottom.", confidence: "confirmed", reasoning: "User explicitly described crispy pot bottom. This is the hakeek technique." },
      { step_number: 6, instruction: "Fry almonds in 1 tbsp ghee until golden, add raisins for 30 seconds until plump.", confidence: "speculative", reasoning: "User confirmed garnishes but not preparation method. Frying in ghee is traditional." },
      { step_number: 7, instruction: "Invert pot onto large round tray so hakeek crust is on top. Place lamb over rice, scatter fried almonds and raisins.", confidence: "confirmed", reasoning: "Large round serving tray and garnish confirmed by user." },
    ],
  },
  heritage_card: {
    dish_origin: "Al-Ahsa Oasis, Eastern Province, Saudi Arabia",
    occasions: ["Eid al-Fitr", "Eid al-Adha", "Family celebrations", "Weddings", "Welcoming guests"],
    cultural_context: "Machboos Hasawi is the ceremonial centerpiece of Al-Ahsa celebration culture, distinguished by the deliberate cultivation of hakeek — the crispy caramelized rice crust. In Al-Ahsa households, family members negotiating for the hakeek is a recognized social ritual. The dish reflects Al-Ahsa's position as a crossroads of Persian, Indian, and Arabian culinary traditions.",
    ingredient_provenance: {
      "Hasawi rice": "Heritage red grain from Al-Ahsa oasis farms, one of the few remaining Saudi indigenous rice varieties",
      "Saffron": "Imported via Persian Gulf trade from Iran (Khorasan)",
      "Dried lime": "Oman and the Gulf; limes boiled in salt water then sun-dried",
      "Lamb": "Local Najdi and Hejazi sheep breeds",
    },
    nutrition_per_serving: { calories: 680, protein_g: 42, carbs_g: 71, fat_g: 24 },
  },
  confidence_scores: { ingredients: 78, technique: 72, spicing: 65, timing: 55, cultural_context: 82 },
  reconstruction_narrative: "This classic Al-Ahsa Eid machboos was reconstructed with high confidence for its core identity. The strongest evidence came from the vivid description of the crispy pot bottom — a definitive Al-Ahsa fingerprint. The greatest gap is the grandmother's proprietary baharat blend, which is irretrievably lost; the reconstruction defaults to the canonical Al-Ahsa seven-spice baharat. The saffron-turmeric question was resolved by using both, a common Hasawi practice for special occasions.",
};

const HEJAZI_BREAKFAST = {
  dish_name: {
    arabic: "فول مدمس حجازي",
    english: "Hejazi Stewed Fava Beans",
    transliteration: "Foul Medames Hijazi",
  },
  region: {
    name: "Hejaz (Western Province)",
    name_arabic: "الحجاز",
    description: "The western region of Saudi Arabia encompassing Makkah, Madinah, and Jeddah, historically shaped by centuries of Hajj pilgrimage trade routes that introduced Egyptian, Levantine, and East African culinary influences.",
  },
  historical_period: "Mid-to-late 20th century, approximately 1960s-1990s, consistent with the described tradition of purchasing bread from a neighborhood bakery.",
  summary: "This reconstruction documents a classic Hejazi Friday breakfast of foul medames, prepared through overnight soaking and slow morning boiling of dried fava beans, dressed with generous olive oil, fresh lemon juice, and cumin, occasionally crowned with eggs. The Friday timing, the neighborhood bakery bread, and the specific trio of olive oil, lemon, and cumin place this firmly within the Hejazi urban breakfast tradition.",
  parsed_input: {
    confirmed_elements: [
      { element: "Fava beans (foul)", type: "ingredient", original_text: "كانت تاخذ فول" },
      { element: "Overnight soaking", type: "technique", original_text: "وتنقعه من الليل" },
      { element: "Cooked until soft and tender", type: "technique", original_text: "تطبخه لين يستوي ويصير طري" },
      { element: "Olive oil, generous amount", type: "ingredient", original_text: "تحط عليه زيت زيتون كثير" },
      { element: "Lemon juice", type: "ingredient", original_text: "وليمون" },
      { element: "Cumin", type: "ingredient", original_text: "وكمون" },
      { element: "Eggs on top (optional)", type: "ingredient", original_text: "وأحياناً تحط بيض فوقه" },
      { element: "Bread from neighborhood bakery", type: "ingredient", original_text: "والخبز كان عادي من الفرن اللي جنب البيت" },
      { element: "Friday breakfast occasion", type: "occasion", original_text: "فطور أيام الجمعة" },
      { element: "Aromatic presence filling the house", type: "technique", original_text: "كانت ريحتها تملا البيت الصبح" },
    ],
    inferred_elements: [
      { element: "Dried fava beans (not canned)", type: "ingredient", reasoning: "The overnight soaking step confirms these are dried fava beans, consistent with traditional Hejazi preparation before canned goods became standard.", confidence: 0.92 },
      { element: "Salt added during or after cooking", type: "ingredient", reasoning: "A universal baseline in all foul medames recipes. Almost certainly used but not mentioned.", confidence: 0.98 },
      { element: "Garlic (1-2 cloves, crushed)", type: "ingredient", reasoning: "Present in nearly every Hejazi and Egyptian-influenced foul preparation. Its omission from memory is consistent with how cooks treat foundational aromatics.", confidence: 0.85 },
      { element: "Long slow boiling, 2-3 hours on low heat", type: "timing", reasoning: "Dried fava beans after overnight soaking typically require 1.5 to 3 hours of gentle simmering to reach the described soft and tender texture.", confidence: 0.88 },
      { element: "Partial mashing of beans", type: "technique", reasoning: "Traditional Hejazi foul achieves a creamy texture by partially mashing the beans against the pot wall while keeping some whole for texture.", confidence: 0.75 },
      { element: "Served in a communal bowl", type: "serving_style", reasoning: "Hejazi breakfast foul is traditionally served in a shared bowl or individual bowls with bread on the side for scooping.", confidence: 0.80 },
    ],
    speculative_elements: [
      { element: "Fresh tomato or tomato pieces as topping", type: "ingredient", reasoning: "Some Hejazi foul traditions include diced fresh tomato as a topping alongside the olive oil and lemon. The user did not mention this but it is common enough to flag.", confidence: 0.45 },
      { element: "Fresh parsley garnish", type: "ingredient", reasoning: "Parsley is a common garnish in Egyptian-influenced foul preparations and appears in some Hejazi versions. Speculative as the user made no mention of any herb.", confidence: 0.40 },
      { element: "Small dried chili or chili flakes", type: "ingredient", reasoning: "Some Hejazi families add mild heat to their foul. Speculative and should be verified with the family.", confidence: 0.35 },
    ],
    identified_gaps: [
      "Type of fava beans (small Egyptian or large broad)",
      "Whether garlic was used",
      "Exact cooking duration",
      "Whether beans were fully mashed, partially mashed, or left whole",
      "Egg preparation method (poached in beans, fried, or boiled)",
      "Type of bread from the bakery (samoon, tamees, or regular khubz)",
    ],
  },
  recipe: {
    servings: 4,
    prep_time: "10 minutes (plus overnight soak)",
    cook_time: "2 hours 30 minutes",
    ingredients: [
      { name_arabic: "فول يابس", name_english: "Dried fava beans", quantity: "2 cups, soaked overnight", confidence: "confirmed", reasoning: "The overnight soaking step confirms dried beans." },
      { name_arabic: "زيت زيتون", name_english: "Extra virgin olive oil", quantity: "1/4 cup plus more for serving", confidence: "confirmed", reasoning: "User emphasized 'a lot of olive oil.'" },
      { name_arabic: "ليمون", name_english: "Fresh lemon juice", quantity: "2-3 tablespoons", confidence: "confirmed", reasoning: "Directly mentioned by user." },
      { name_arabic: "كمون", name_english: "Ground cumin", quantity: "1 teaspoon", confidence: "confirmed", reasoning: "Directly mentioned by user." },
      { name_arabic: "بيض", name_english: "Eggs", quantity: "4 (optional)", confidence: "confirmed", reasoning: "User said 'sometimes she puts eggs on top.'" },
      { name_arabic: "ثوم", name_english: "Garlic", quantity: "2 cloves, crushed", confidence: "inferred", reasoning: "Foundational aromatic in nearly all foul preparations." },
      { name_arabic: "ملح", name_english: "Salt", quantity: "To taste", confidence: "inferred", reasoning: "Universal seasoning." },
      { name_arabic: "خبز", name_english: "Bakery bread (tamees or samoon)", quantity: "4-6 pieces", confidence: "confirmed", reasoning: "User mentioned bread from the neighborhood bakery." },
      { name_arabic: "ماء", name_english: "Water", quantity: "6 cups", confidence: "inferred", reasoning: "Required for boiling the beans." },
    ],
    steps: [
      { step_number: 1, instruction: "Drain the overnight-soaked fava beans and rinse well. Place in a large pot and cover with 6 cups of fresh water.", confidence: "confirmed", reasoning: "Overnight soaking confirmed by user." },
      { step_number: 2, instruction: "Bring to a boil over high heat, then reduce to a gentle simmer. Cover and cook for 2 to 2.5 hours, checking occasionally and adding water if needed, until beans are very soft and starting to break apart.", confidence: "inferred", reasoning: "User said 'cooked until done and soft.' Timing reconstructed from standard dried foul preparation." },
      { step_number: 3, instruction: "When beans are tender, use the back of a ladle to partially mash some beans against the side of the pot, leaving about half whole for texture. The liquid should be thick and creamy.", confidence: "inferred", reasoning: "Partial mashing is the traditional technique for achieving the characteristic creamy-yet-textured consistency." },
      { step_number: 4, instruction: "Stir in the crushed garlic and salt. Cook for another 5 minutes to meld the flavors.", confidence: "inferred", reasoning: "Garlic is a standard foundational aromatic." },
      { step_number: 5, instruction: "If adding eggs: crack them directly into the simmering beans, spacing them apart. Cover and cook 4-5 minutes until whites are set but yolks remain soft.", confidence: "confirmed", reasoning: "User confirmed eggs are sometimes added on top." },
      { step_number: 6, instruction: "Ladle into bowls. Drizzle generously with olive oil, squeeze fresh lemon juice over the top, and sprinkle with cumin. Serve immediately with warm bakery bread for scooping.", confidence: "confirmed", reasoning: "User explicitly described olive oil, lemon, and cumin dressing, with bakery bread." },
    ],
  },
  heritage_card: {
    dish_origin: "Hejaz region, Western Saudi Arabia (Makkah/Jeddah/Madinah)",
    occasions: ["Friday family breakfast", "Daily morning meal", "Ramadan suhoor"],
    cultural_context: "Foul medames is the cornerstone of Hejazi breakfast culture, arriving through centuries of Egyptian and Levantine influence via Hajj trade routes. The Friday breakfast tradition holds special significance — families gather before Friday prayers for a communal meal. The neighborhood bakery relationship, where families send children to buy fresh bread each morning, is a fading urban tradition that defined Hejazi community life for generations.",
    ingredient_provenance: {
      "Fava beans": "Historically grown in Egypt and imported; some local cultivation in the Hejaz highlands",
      "Olive oil": "Historically from the Levant and North Africa via trade; Al-Jouf region in northern Saudi Arabia now produces local olive oil",
      "Cumin": "Widely traded spice, historically sourced from Egypt, India, and the Levant",
      "Lemons": "Grown in Al-Taif and other Saudi agricultural regions with suitable microclimates",
    },
    nutrition_per_serving: { calories: 380, protein_g: 18, carbs_g: 48, fat_g: 14 },
  },
  confidence_scores: { ingredients: 85, technique: 78, spicing: 90, timing: 65, cultural_context: 88 },
  reconstruction_narrative: "This Hejazi Friday breakfast was reconstructed with high confidence due to the user's detailed and specific description. The core elements — dried foul soaked overnight, slow-boiled until soft, dressed with olive oil, lemon, and cumin — are stated directly. The greatest uncertainty lies in the exact cooking duration and whether garlic was included (almost certainly yes, but unmentioned). The egg preparation method is ambiguous — poaching directly in the beans is the most common Hejazi technique, which is what we've reconstructed. The neighborhood bakery bread is a culturally significant detail that anchors this recipe in a specific era of Hejazi urban life.",
};

const ASIRI_DESSERT = {
  dish_name: {
    arabic: "عريكة",
    english: "Areeka (Asiri Banana-Date Bread Dessert)",
    transliteration: "Areeka",
  },
  region: {
    name: "Asir (Southwestern Province)",
    name_arabic: "عسير",
    description: "The mountainous southwestern region of Saudi Arabia centered around Abha, with a distinct culinary identity shaped by highland agriculture, local honey production, and grain-based traditions that differ markedly from the rice-based cuisines of other Saudi regions.",
  },
  historical_period: "Traditional recipe, likely spanning multiple generations. Areeka is one of the oldest documented Asiri desserts, predating modern ingredient availability.",
  summary: "This is a classic Asiri areeka — a dense, sweet confection of crumbled stale bread kneaded with ghee, honey, and mashed banana. The grandmother's hand-kneading technique is the defining step. The user's uncertainty about dates suggests they may have been included, as dates are a traditional areeka component in many Asiri households.",
  parsed_input: {
    confirmed_elements: [
      { element: "Stale/dried bread", type: "ingredient", original_text: "كانت تاخذ خبز يابس" },
      { element: "Crumbled bread", type: "technique", original_text: "وتفتته" },
      { element: "Ghee (samn baladi)", type: "ingredient", original_text: "وتحط عليه سمن بلدي" },
      { element: "Honey", type: "ingredient", original_text: "وعسل" },
      { element: "Banana", type: "ingredient", original_text: "وموز" },
      { element: "Hand-kneaded mixture", type: "technique", original_text: "وتعجنهم بيدها" },
      { element: "Dough-like consistency", type: "technique", original_text: "لين يصير مثل العجينة" },
      { element: "Sweet and heavy", type: "flavor", original_text: "كانت حلوة وثقيلة" },
      { element: "Served after lunch", type: "occasion", original_text: "كنا ناكلها بعد الغدا" },
    ],
    inferred_elements: [
      { element: "Whole wheat bread (local Asiri khubz)", type: "ingredient", reasoning: "Asiri areeka traditionally uses whole wheat bread or flatbread, consistent with the grain-based culinary traditions of the mountainous region.", confidence: 0.88 },
      { element: "Asiri mountain honey (from Asir highland bees)", type: "ingredient", reasoning: "Asir is Saudi Arabia's most famous honey-producing region. A grandmother making areeka would almost certainly use local mountain honey, prized for its dark color and intense flavor.", confidence: 0.90 },
      { element: "Ripe bananas for natural sweetness and binding", type: "ingredient", reasoning: "The bananas serve as both sweetener and binder in areeka. They must be ripe to mash easily and provide the cohesive texture described.", confidence: 0.85 },
      { element: "Bread softened with warm water or milk before kneading", type: "technique", reasoning: "Stale bread must be moistened before it can be kneaded into a dough-like consistency. Warm water or warm milk is the traditional softening agent.", confidence: 0.82 },
    ],
    speculative_elements: [
      { element: "Dates mixed into the dough", type: "ingredient", reasoning: "The user explicitly questioned whether dates were included. Dates are a common areeka addition in many Asiri families, providing extra sweetness and binding. Given the user's uncertainty, dates were likely present but not prominently remembered.", confidence: 0.60 },
      { element: "Black seed (habba sawda) or sesame seeds", type: "ingredient", reasoning: "Some Asiri areeka variations include black seed or sesame for added flavor and texture. This is speculative with no mention from the user.", confidence: 0.30 },
      { element: "Cream or qishta layered on top", type: "ingredient", reasoning: "Modern areeka presentations sometimes include a cream topping, though this is more common in restaurant versions than traditional home preparation.", confidence: 0.25 },
    ],
    identified_gaps: [
      "Whether dates were included",
      "Type of bread used (wheat flatbread, regular khubz, or specialty bread)",
      "Type of honey (mountain wildflower, sidr, or other)",
      "Whether bread was softened with water or milk",
      "Exact proportions of ghee to bread",
      "Whether any seeds or spices were added",
    ],
  },
  recipe: {
    servings: 6,
    prep_time: "15 minutes",
    cook_time: "10 minutes",
    ingredients: [
      { name_arabic: "خبز يابس", name_english: "Stale whole wheat bread", quantity: "4 cups, broken into pieces", confidence: "confirmed", reasoning: "User said 'she takes dried bread and crumbles it.'" },
      { name_arabic: "سمن بلدي", name_english: "Local ghee (samn baladi)", quantity: "1/2 cup, melted", confidence: "confirmed", reasoning: "Directly mentioned by user." },
      { name_arabic: "عسل جبلي", name_english: "Mountain honey", quantity: "1/2 cup", confidence: "confirmed", reasoning: "Directly mentioned. Inferred to be local Asiri honey." },
      { name_arabic: "موز", name_english: "Ripe bananas", quantity: "3 large, mashed", confidence: "confirmed", reasoning: "Directly mentioned by user." },
      { name_arabic: "تمر", name_english: "Dates (pitted and chopped)", quantity: "1/2 cup (optional)", confidence: "speculative", reasoning: "User was uncertain: 'I don't know if she added dates too or not.'" },
      { name_arabic: "ماء دافئ", name_english: "Warm water or milk", quantity: "1/2 cup", confidence: "inferred", reasoning: "Required to soften the stale bread before kneading." },
    ],
    steps: [
      { step_number: 1, instruction: "Break the stale bread into small pieces. Place in a large bowl and sprinkle with warm water or milk. Let sit for 5 minutes until bread is softened but not soggy.", confidence: "inferred", reasoning: "Stale bread must be moistened to achieve the kneadable consistency described." },
      { step_number: 2, instruction: "Mash the ripe bananas separately until smooth. If using dates, chop them finely or mash them together with the banana.", confidence: "confirmed", reasoning: "Banana confirmed by user. Dates are speculative but included as optional." },
      { step_number: 3, instruction: "Pour the melted ghee over the softened bread. Add the mashed banana, honey, and dates if using. Begin kneading with your hands, pressing and folding the mixture.", confidence: "confirmed", reasoning: "User described the hand-kneading technique specifically: 'she kneads them with her hands.'" },
      { step_number: 4, instruction: "Continue kneading for 5-8 minutes until the mixture is cohesive and dough-like, with no dry bread pieces remaining. The texture should be dense, sticky, and heavy.", confidence: "confirmed", reasoning: "User described the target: 'until it becomes like dough' and noted it was 'sweet and heavy.'" },
      { step_number: 5, instruction: "Shape into a mound on a serving plate or press into a shallow bowl. Drizzle with additional honey and a spoonful of ghee on top. Serve at room temperature after lunch.", confidence: "inferred", reasoning: "Traditional areeka presentation. User confirmed it was eaten after lunch." },
    ],
  },
  heritage_card: {
    dish_origin: "Asir Province highlands, Southwestern Saudi Arabia",
    occasions: ["After-lunch dessert", "Family gatherings", "Ramadan", "Hospitality for guests"],
    cultural_context: "Areeka is one of the signature desserts of Asir Province, born from the resourcefulness of highland communities who waste nothing — stale bread becomes the foundation of a beloved sweet. The hand-kneading process is deeply personal; each grandmother's areeka has a distinct texture based on her kneading style and proportions. The dish embodies Asir's culinary identity: grain-based rather than rice-based, sweetened with local mountain honey rather than sugar, and enriched with the region's prized ghee.",
    ingredient_provenance: {
      "Mountain honey": "Asir highland apiaries, particularly from wildflower and sidr tree blossoms; Saudi Arabia's most celebrated honey-producing region",
      "Ghee (samn baladi)": "Locally produced from sheep or goat milk in Asir's pastoral communities",
      "Bananas": "Grown in the subtropical lowlands of Jazan and southern Asir, one of Saudi Arabia's few banana-growing regions",
      "Wheat bread": "Historically from locally grown wheat in Asir's terraced mountain farms",
    },
    nutrition_per_serving: { calories: 420, protein_g: 6, carbs_g: 62, fat_g: 18 },
  },
  confidence_scores: { ingredients: 82, technique: 88, spicing: 70, timing: 75, cultural_context: 85 },
  reconstruction_narrative: "This areeka was reconstructed with high confidence because the user provided a remarkably complete description of the core process: stale bread crumbled, combined with ghee, honey, and banana, then hand-kneaded to a dough-like consistency. The only significant unknown is whether dates were included — the user's own uncertainty suggests they might have been, as dates are a traditional areeka component. The bread type is inferred as whole wheat based on Asiri tradition. The honey is inferred as local mountain honey, which would be the default choice for any Asiri grandmother.",
};

export const CACHED_RESPONSES = {
  "hasawi-eid": HASAWI_EID,
  "hejazi-breakfast": HEJAZI_BREAKFAST,
  "asiri-dessert": ASIRI_DESSERT,
};

export function findCachedResponse(inputText) {
  if (inputText.includes("الأحساء") || inputText.includes("مقرمش") || inputText.includes("لوز وزبيب")) {
    return HASAWI_EID;
  }
  if (inputText.includes("فول") || inputText.includes("زيت زيتون") || inputText.includes("فطور")) {
    return HEJAZI_BREAKFAST;
  }
  if (inputText.includes("خبز يابس") || inputText.includes("سمن بلدي") || inputText.includes("عسل وموز")) {
    return ASIRI_DESSERT;
  }
  return HASAWI_EID;
}

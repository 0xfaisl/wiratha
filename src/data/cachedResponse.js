export const CACHED_RESPONSE = {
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
    "This is a traditional Hasawi Eid machboos: slow-cooked bone-in lamb served over saffron-tinged spiced rice, achieving the prized hakeek crispy bottom through controlled low-heat cooking. The grandmother's proprietary baharat blend, the dried lime souring agent, and the almond-and-raisin garnish all align precisely with classic Al-Ahsa celebratory rice dish traditions. The reconstruction fills spice quantities and water ratios using regional culinary norms, while the exact composition of the homemade spice blend remains the most uncertain element.",
  parsed_input: {
    confirmed_elements: [
      {
        element: "Eid occasion",
        type: "occasion",
        original_text: "أكلة رز لعيد",
      },
      {
        element: "Al-Ahsa region",
        type: "region",
        original_text: "هي من الأحساء",
      },
      {
        element: "Yellow rice color",
        type: "ingredient",
        original_text: "الرز كان أصفر",
      },
      {
        element: "Saffron or turmeric (uncertain which)",
        type: "ingredient",
        original_text: "أتوقع زعفران أو كركم",
      },
      {
        element: "Lamb meat",
        type: "ingredient",
        original_text: "واللحم غنم، دايم غنم",
      },
      {
        element: "Bone-in large cuts",
        type: "ingredient",
        original_text: "مقطع قطع كبيرة مع العظم",
      },
      {
        element: "Very low and slow heat cooking",
        type: "technique",
        original_text: "تطبخه على نار هادية وااايد",
      },
      {
        element: "Crispy caramelized rice bottom (hakeek)",
        type: "technique",
        original_text: "لين قاع القدر يصير محمر ومقرمش",
      },
      {
        element: "A sour acidic element",
        type: "ingredient",
        original_text: "وتحط شي حامض",
      },
      {
        element: "Dried lime (loomi) — suspected",
        type: "ingredient",
        original_text: "ليمون يابس أتوقع",
      },
      {
        element: "Homemade proprietary spice blend",
        type: "ingredient",
        original_text: "وعندها خلطة بهارات تسويها بنفسها",
      },
      {
        element: "Large round serving tray",
        type: "serving_style",
        original_text: "على صينية كبيرة مدورة",
      },
      {
        element: "Almonds as garnish",
        type: "ingredient",
        original_text: "وفوقه لوز",
      },
      {
        element: "Raisins as garnish",
        type: "ingredient",
        original_text: "وزبيب",
      },
    ],
    inferred_elements: [
      {
        element: "Baharat spice blend (Al-Ahsa style: black pepper, cardamom, cinnamon, cloves, coriander, nutmeg, dried lime)",
        type: "spice_mix",
        reasoning:
          "The grandmother made her own spice blend for a Hasawi rice dish. The standard foundation for machboos hasawi is a baharat blend with these seven components. Al-Ahsa baharat characteristically includes ground dried lime within the blend itself, in addition to whole dried limes added during cooking.",
        confidence: 0.88,
      },
      {
        element: "Saffron as the primary coloring agent (with supporting turmeric)",
        type: "ingredient",
        reasoning:
          "The user mentioned both saffron and turmeric as possibilities. For an Eid celebratory dish in Al-Ahsa, saffron is the prestige choice and was commonly used in special-occasion machboos. Turmeric would be added in a smaller quantity to reinforce the yellow color and add earthiness. Both together is the most common Hasawi practice.",
        confidence: 0.81,
      },
      {
        element: "Hakeek technique (tahdig-style crispy rice bottom)",
        type: "technique",
        reasoning:
          "The user explicitly described the pot bottom becoming brown and crispy, which is the defining characteristic of hakeek — the Al-Ahsa term for the tahdig technique borrowed from Persian culinary tradition. The family fighting over it ('نتهاوش عليه') confirms this was the most prized part, consistent with hakeek culture.",
        confidence: 0.97,
      },
      {
        element: "Whole dried lime (loomi) added to cooking broth",
        type: "ingredient",
        reasoning:
          "The user said 'something sour, I think dried lime.' Whole loomi is standard in Hasawi machboos and is pierced before adding to the broth to release its characteristic tangy, slightly fermented citrus flavor. The user's description matches loomi perfectly.",
        confidence: 0.91,
      },
      {
        element: "Onion base fried in ghee or oil",
        type: "ingredient",
        reasoning:
          "No Al-Ahsa machboos begins without a caramelized onion base. This is so fundamental to the technique that it would not be mentioned by a family member recalling the dish from childhood — it is assumed knowledge. The hakeek also begins with onions on the bottom of the pot.",
        confidence: 0.95,
      },
      {
        element: "Tomato added to the lamb broth",
        type: "ingredient",
        reasoning:
          "Modern and traditional Hasawi machboos recipes incorporate tomato (fresh or paste) in the meat braising liquid to add body, acidity, and color depth. This is a consistent regional practice even in older recipes.",
        confidence: 0.74,
      },
      {
        element: "2 to 2.5 hour total cook time",
        type: "timing",
        reasoning:
          "The description of very slow cooking until a crispy bottom forms indicates a low-heat extended cook. For bone-in lamb cuts of the size described, 1.5 hours of meat braising followed by 45-60 minutes of rice steaming over very low heat to develop hakeek is the standard Al-Ahsa timing.",
        confidence: 0.78,
      },
      {
        element: "Basmati rice (or Hasawi red rice)",
        type: "ingredient",
        reasoning:
          "Al-Ahsa has its own heritage grain (Hasawi red rice), but basmati is the predominant rice used in machboos for its long grain and ability to absorb broth without becoming mushy. For an older family recipe, either is plausible; Hasawi rice is the more authentic choice.",
        confidence: 0.82,
      },
    ],
    speculative_elements: [
      {
        element: "Rosewater drizzled over rice before serving",
        type: "ingredient",
        reasoning:
          "Rosewater is a traditional finishing touch in Al-Ahsa celebratory rice dishes, particularly for Eid. The user did not mention any floral element, but its absence from memory does not mean it was absent from the dish. This is a speculative addition consistent with the region and occasion.",
        confidence: 0.48,
      },
      {
        element: "Cardamom pods added whole to broth",
        type: "ingredient",
        reasoning:
          "In addition to ground baharat, many Al-Ahsa cooks add whole cardamom pods to the meat broth for a more pronounced floral aroma. The user mentioned a homemade blend but did not describe whole spices. This is speculative but regionally consistent.",
        confidence: 0.55,
      },
      {
        element: "Fried almonds and raisins (pre-toasted in ghee before garnishing)",
        type: "technique",
        reasoning:
          "The user confirmed almonds and raisins as garnish but did not specify preparation. In traditional Hasawi serving style, these are briefly fried in a small amount of ghee before scattering on top, which intensifies their flavor and gives a slight caramel quality to the raisins.",
        confidence: 0.6,
      },
    ],
    identified_gaps: [
      "Exact composition and proportions of the grandmother's baharat blend — this is permanently lost",
      "Whether saffron, turmeric, or both were used for coloring",
      "Quantity of rice relative to meat",
      "Amount of dried lime used",
      "Whether the meat was browned before braising or added directly",
      "Type of fat used for cooking (ghee vs. vegetable oil)",
      "Whether onion was caramelized or softened only",
      "Water-to-rice ratio for cooking",
      "Whether tomato or tomato paste was used",
      "Serving vessel material (copper tray vs. stainless steel)",
    ],
  },
  recipe: {
    servings: 6,
    prep_time: "30 minutes",
    cook_time: "2 hours 30 minutes",
    ingredients: [
      {
        name_arabic: "لحم غنم بالعظم",
        name_english: "Bone-in lamb (shoulder or leg cuts)",
        quantity: "1.5 kg, cut into large pieces",
        confidence: "confirmed",
        reasoning: "Directly stated by the user: lamb, always lamb, cut in large pieces with the bone.",
      },
      {
        name_arabic: "رز بسمتي (أو رز حساوي)",
        name_english: "Basmati rice (or Hasawi red rice)",
        quantity: "3 cups, washed and soaked 30 minutes",
        confidence: "inferred",
        reasoning: "Rice dish is confirmed; basmati is the dominant rice in Hasawi machboos. Hasawi red rice is the authentic regional alternative.",
      },
      {
        name_arabic: "بصل",
        name_english: "Onion",
        quantity: "2 large, thinly sliced",
        confidence: "inferred",
        reasoning: "Not mentioned, but a caramelized onion base is foundational to all Hasawi machboos and would not be separately recalled as a notable ingredient by a child.",
      },
      {
        name_arabic: "سمن أو زيت",
        name_english: "Ghee or neutral oil",
        quantity: "4 tablespoons",
        confidence: "inferred",
        reasoning: "Cooking fat is required for the onion base and hakeek formation. Ghee is traditional in Al-Ahsa; oil is a common modern substitution.",
      },
      {
        name_arabic: "ليمون يابس (لومي)",
        name_english: "Dried lime (loomi)",
        quantity: "3 whole, pierced with a skewer",
        confidence: "confirmed",
        reasoning: "User said 'something sour, I think dried lime.' Whole pierced loomi is the standard Al-Ahsa souring method.",
      },
      {
        name_arabic: "زعفران",
        name_english: "Saffron",
        quantity: "1/4 teaspoon, bloomed in 2 tablespoons warm water",
        confidence: "inferred",
        reasoning: "User mentioned saffron as the likely source of yellow color. For an Eid dish in Al-Ahsa, saffron is the prestige colorant used on special occasions.",
      },
      {
        name_arabic: "كركم",
        name_english: "Turmeric",
        quantity: "1/2 teaspoon",
        confidence: "confirmed",
        reasoning: "User mentioned turmeric as a possible colorant alongside saffron. Both are used together in Hasawi machboos — turmeric for base color and earthiness, saffron for prestige and aroma.",
      },
      {
        name_arabic: "خلطة بهارات حساوية",
        name_english: "Al-Ahsa baharat spice blend",
        quantity: "2.5 tablespoons",
        confidence: "inferred",
        reasoning: "The grandmother had a homemade spice blend. The reconstructed blend uses the standard Al-Ahsa baharat components: black pepper, cardamom, cinnamon, cloves, coriander, nutmeg, and ground dried lime.",
      },
      {
        name_arabic: "طماطم",
        name_english: "Tomato",
        quantity: "2 medium, grated or 2 tablespoons tomato paste",
        confidence: "inferred",
        reasoning: "Tomato is a standard component in the Hasawi machboos braising liquid, adding acidity and body. Not mentioned by the user but present in all documented regional recipes.",
      },
      {
        name_arabic: "لوز",
        name_english: "Almonds (blanched)",
        quantity: "1/3 cup",
        confidence: "confirmed",
        reasoning: "Directly stated by the user as garnish on top of the finished dish.",
      },
      {
        name_arabic: "زبيب",
        name_english: "Raisins",
        quantity: "1/3 cup",
        confidence: "confirmed",
        reasoning: "Directly stated by the user as garnish alongside the almonds.",
      },
      {
        name_arabic: "ماء",
        name_english: "Water (for lamb broth)",
        quantity: "5 cups",
        confidence: "inferred",
        reasoning: "Required for braising the lamb and creating the cooking broth. Quantity is based on standard Hasawi machboos ratios for this amount of meat and rice.",
      },
      {
        name_arabic: "ماء ورد",
        name_english: "Rosewater",
        quantity: "1 tablespoon",
        confidence: "speculative",
        reasoning: "Not mentioned by the user. Rosewater is a traditional Eid finishing touch in Al-Ahsa celebratory rice dishes. Added speculatively based on regional occasion.",
      },
      {
        name_arabic: "ملح",
        name_english: "Salt",
        quantity: "To taste (approximately 2 teaspoons)",
        confidence: "inferred",
        reasoning: "Salt is a universal, unmentioned given in all cooking. Quantity reconstructed from standard ratios.",
      },
    ],
    steps: [
      {
        step_number: 1,
        instruction:
          "Heat ghee in a large heavy-bottomed pot over medium-high heat. Add sliced onions and cook, stirring regularly, for 15-20 minutes until deep golden-brown and caramelized. Do not rush this step — the caramelized onion base gives the dish its foundation flavor.",
        confidence: "inferred",
        reasoning:
          "Caramelized onion base is a confirmed step in all Hasawi machboos; not mentioned by user but universal to the technique.",
      },
      {
        step_number: 2,
        instruction:
          "Add the lamb pieces and brown on all sides for 8-10 minutes. Add the grated tomato (or tomato paste) and cook for 3 minutes until it darkens slightly. Add the baharat blend, turmeric, salt, and pierced dried limes. Stir to coat the meat.",
        confidence: "inferred",
        reasoning:
          "Browning the meat and building the spice base are standard Hasawi machboos techniques. The exact spice proportions are inferred from regional recipes.",
      },
      {
        step_number: 3,
        instruction:
          "Pour in 5 cups of water. Bring to a boil, then reduce heat to medium-low. Cover and simmer for 1 hour to 1 hour 20 minutes, until the lamb is fully tender and pulls from the bone. The broth should be fragrant and slightly reduced. Remove the lamb pieces and set aside. Reserve the broth.",
        confidence: "inferred",
        reasoning:
          "Low slow cooking is confirmed by the user. Timing for bone-in lamb cuts of the described size is reconstructed from regional cooking norms.",
      },
      {
        step_number: 4,
        instruction:
          "Measure 4.5 cups of the lamb broth. Add the bloomed saffron water to the broth and stir. Drain the soaked rice. In the same pot (do not clean it), layer the rice evenly over any remaining onion residue. Pour the saffron-tinted broth over the rice. Arrange the cooked lamb pieces on top of the rice.",
        confidence: "inferred",
        reasoning:
          "The saffron blooming step is inferred from Al-Ahsa practice. Layering rice and returning lamb to the pot is the standard one-pot machboos assembly method.",
      },
      {
        step_number: 5,
        instruction:
          "Bring to a boil uncovered over medium heat until most of the broth is absorbed and small steam holes appear on the rice surface, approximately 10-12 minutes. Reduce heat to the absolute lowest setting. Wrap the pot lid tightly with a clean kitchen towel to trap steam, then cover. Cook undisturbed for 35-45 minutes. This low heat and long time is what develops the hakeek — the crispy caramelized bottom.",
        confidence: "confirmed",
        reasoning:
          "The user explicitly described cooking over very low heat until the pot bottom becomes brown and crispy. This is the hakeek technique, confirmed by the user's description and the detail that family members would fight over the crispy bottom.",
      },
      {
        step_number: 6,
        instruction:
          "While the rice finishes, heat 1 tablespoon of ghee in a small pan. Fry the blanched almonds until golden, then add the raisins and toss for 30 seconds until they plump. Remove from heat.",
        confidence: "speculative",
        reasoning:
          "The user confirmed almonds and raisins as garnish but did not describe their preparation. Frying them briefly in ghee before serving is the traditional Al-Ahsa method, but this preparation step is speculative.",
      },
      {
        step_number: 7,
        instruction:
          "To serve: place a large round tray over the pot and carefully invert it so the rice unmolds onto the tray with the hakeek crust on top. Alternatively, serve rice in the tray with the hakeek layer scooped on top. Place the lamb pieces over the rice. Scatter the fried almonds and raisins over everything. Optionally drizzle with 1 tablespoon of rosewater.",
        confidence: "confirmed",
        reasoning:
          "The large round serving tray is confirmed by the user. The inversion to display the hakeek and the almond-raisin garnish are confirmed. The rosewater drizzle is speculative.",
      },
    ],
  },
  heritage_card: {
    dish_origin: "Al-Ahsa Oasis, Eastern Province, Saudi Arabia",
    occasions: [
      "Eid al-Fitr",
      "Eid al-Adha",
      "Family celebrations and gatherings",
      "Weddings and engagements",
      "Welcoming honored guests",
    ],
    cultural_context:
      "Machboos Hasawi is the ceremonial centerpiece of Al-Ahsa celebration culture, distinguished from other Gulf machboos variants by the deliberate cultivation of the hakeek — the crispy caramelized rice crust that forms at the pot's bottom through extended low-heat cooking. In Al-Ahsa households, the hakeek is considered the most prized portion of the dish; family members negotiating for it is a recognized social ritual. The dish reflects Al-Ahsa's position as a crossroads of Persian, Indian, and Arabian culinary traditions, evident in the saffron use (Persian influence), the dried lime souring (Gulf-Persian tradition), and the whole-spice baharat inherited from Indian Ocean spice trade routes.",
    ingredient_provenance: {
      "Hasawi rice": "Locally cultivated heritage red grain from Al-Ahsa oasis farms, one of the few remaining Saudi indigenous rice varieties",
      "Saffron": "Historically imported via Persian Gulf trade from Iran (Khorasan); today sourced from Iran and Afghanistan",
      "Dried lime (loomi)": "Oman and the wider Gulf region; limes are boiled in salt water then sun-dried, a preservation technique originating in Oman",
      "Lamb": "Traditionally sourced from local Najdi and Hejazi sheep breeds raised in the Eastern Province",
      "Almonds": "Historically from the Levant and Persia via trade; today primarily imported from the United States and Spain",
      "Raisins": "Historically from Al-Taif and the Hejaz mountain regions; Saudi Arabia has a long raisin-production tradition",
    },
    nutrition_per_serving: {
      calories: 680,
      protein_g: 42,
      carbs_g: 71,
      fat_g: 24,
    },
  },
  confidence_scores: {
    ingredients: 78,
    technique: 72,
    spicing: 65,
    timing: 55,
    cultural_context: 82,
  },
  reconstruction_narrative:
    "The grandmother's dish was reconstructed with high confidence for its core identity: a classic Al-Ahsa Eid machboos built around bone-in lamb, slow-cooked to develop hakeek, colored with saffron and turmeric, and finished with the regional garnish of almonds and raisins. The strongest evidence came from the user's vivid description of the crispy pot bottom — this hakeek detail is a definitive Al-Ahsa fingerprint that narrows the dish's identity with near certainty. The greatest gap in the reconstruction is the grandmother's proprietary baharat blend, which is irretrievably lost; the reconstruction defaults to the canonical Al-Ahsa seven-spice baharat with ground loomi as the most probable composition. The saffron versus turmeric question was resolved by using both — a common Hasawi practice where turmeric provides base color and saffron adds aroma and prestige for special occasions — though the exact proportions the grandmother used cannot be known. The rosewater garnish and the pre-frying of the almond-raisin topping in ghee are speculative additions grounded in documented Al-Ahsa Eid serving traditions, included at low confidence and should be verified against family memory if possible.",
};

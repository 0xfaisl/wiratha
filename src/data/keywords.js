const KEYWORD_MAP = [
  { arabic: "رز", english: "Rice", confidence: "confirmed" },
  { arabic: "دجاج", english: "Chicken", confidence: "confirmed" },
  { arabic: "لحم", english: "Meat/Lamb", confidence: "confirmed" },
  { arabic: "غنم", english: "Lamb", confidence: "confirmed" },
  { arabic: "سمك", english: "Fish", confidence: "confirmed" },
  { arabic: "بيض", english: "Eggs", confidence: "confirmed" },
  { arabic: "فول", english: "Fava beans", confidence: "confirmed" },
  { arabic: "خبز", english: "Bread", confidence: "confirmed" },
  { arabic: "حامض", english: "Sour element", confidence: "confirmed" },
  { arabic: "ليمون", english: "Lime/Lemon", confidence: "inferred" },
  { arabic: "زعفران", english: "Saffron", confidence: "inferred" },
  { arabic: "كركم", english: "Turmeric", confidence: "inferred" },
  { arabic: "بهارات", english: "Spice blend", confidence: "inferred" },
  { arabic: "كمون", english: "Cumin", confidence: "inferred" },
  { arabic: "عسل", english: "Honey", confidence: "confirmed" },
  { arabic: "سمن", english: "Ghee", confidence: "confirmed" },
  { arabic: "موز", english: "Banana", confidence: "confirmed" },
  { arabic: "تمر", english: "Dates", confidence: "inferred" },
  { arabic: "زيت زيتون", english: "Olive oil", confidence: "confirmed" },
  { arabic: "بصل", english: "Onion", confidence: "inferred" },
  { arabic: "طماط", english: "Tomato", confidence: "inferred" },
  { arabic: "زبيب", english: "Raisins", confidence: "confirmed" },
  { arabic: "لوز", english: "Almonds", confidence: "confirmed" },
  { arabic: "الأحساء", english: "Al-Ahsa region", confidence: "confirmed" },
  { arabic: "حجاز", english: "Hejazi region", confidence: "confirmed" },
  { arabic: "عسير", english: "Asiri region", confidence: "confirmed" },
  { arabic: "نجد", english: "Najdi region", confidence: "confirmed" },
  { arabic: "مقرمش", english: "Crispy layer", confidence: "confirmed" },
  { arabic: "محمر", english: "Browned/crispy", confidence: "confirmed" },
];

const SPECULATIVE_EXTRAS = [
  { arabic: "", english: "Rosewater", confidence: "speculative" },
  { arabic: "", english: "Saffron coloring", confidence: "speculative" },
  { arabic: "", english: "Cardamom", confidence: "speculative" },
];

export function extractKeywords(inputText) {
  const found = KEYWORD_MAP.filter((kw) => inputText.includes(kw.arabic));
  const items = found.slice(0, 6);

  if (items.length < 4) {
    items.push(SPECULATIVE_EXTRAS[0]);
  }
  if (items.length < 8) {
    items.push(SPECULATIVE_EXTRAS[1]);
  }

  return items.slice(0, 8);
}

export async function reconstructRecipe(apiKey, systemPrompt, inputText) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        system: systemPrompt,
        messages: [{ role: "user", content: inputText }],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("The AI is busy right now. Please try again in a moment.");
      }
      throw new Error(`Request failed (${response.status}). Please try again.`);
    }

    const data = await response.json();
    const text = data.content[0].text;

    const clean = text
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();

    try {
      return JSON.parse(clean);
    } catch {
      return { _raw: true, text };
    }
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("The request timed out. Please try again.", { cause: err });
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

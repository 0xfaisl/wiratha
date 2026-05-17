export async function reconstructRecipe(apiKey, systemPrompt, inputText) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 8192,
      stream: true,
      system: systemPrompt,
      messages: [{ role: "user", content: inputText }],
    }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("The AI is busy right now. Please try again in a moment.");
    }
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText = "";
  let buffer = "";
  let hitMaxTokens = false;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const payload = line.slice(6).trim();
      if (!payload || payload === "[DONE]") continue;

      try {
        const event = JSON.parse(payload);
        if (event.type === "content_block_delta" && event.delta?.text) {
          fullText += event.delta.text;
        }
        if (event.type === "message_delta" && event.delta?.stop_reason === "max_tokens") {
          hitMaxTokens = true;
        }
      } catch {
        // non-JSON SSE line, skip
      }
    }
  }

  if (hitMaxTokens) {
    throw new Error("The recipe was too complex to fully reconstruct. Please try a shorter description.");
  }

  if (!fullText.trim()) {
    throw new Error("No response received. Please try again.");
  }

  const jsonStart = fullText.indexOf("{");
  const jsonEnd = fullText.lastIndexOf("}");

  if (jsonStart === -1 || jsonEnd === -1 || jsonEnd <= jsonStart) {
    return { _raw: true, text: fullText };
  }

  let jsonStr = fullText.slice(jsonStart, jsonEnd + 1);
  jsonStr = jsonStr.replace(/,\s*([}\]])/g, "$1");

  try {
    return JSON.parse(jsonStr);
  } catch {
    return { _raw: true, text: fullText };
  }
}

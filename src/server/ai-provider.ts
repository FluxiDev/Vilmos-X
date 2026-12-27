import { getGroqKeys, serverEnv } from "../lib/env";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };
export type ProviderResult = { content: string; provider: "groq" | "gateway" };

let keyCursor = 0;

async function requestOpenAICompatible(url: string, key: string, model: string, messages: ChatMessage[]) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, messages, temperature: 0.4, stream: false }),
    signal: AbortSignal.timeout(45_000),
  });
  if (!response.ok) throw new Error(`Provider HTTP ${response.status}`);
  const payload: unknown = await response.json();
  if (!payload || typeof payload !== "object" || !("choices" in payload)) throw new Error("Érvénytelen provider válasz.");
  const choices = (payload as { choices?: { message?: { content?: unknown } }[] }).choices;
  const content = choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) throw new Error("A provider üres választ adott.");
  return content.trim();
}

export async function generateChatReply(messages: ChatMessage[]): Promise<ProviderResult> {
  const keys = getGroqKeys();
  let lastError: unknown = new Error("Nincs konfigurált Groq API-kulcs.");
  for (let attempt = 0; attempt < keys.length; attempt++) {
    const index = (keyCursor + attempt) % keys.length;
    try {
      const content = await requestOpenAICompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        keys[index],
        serverEnv.GROQ_MODEL,
        messages,
      );
      keyCursor = (index + 1) % keys.length;
      return { content, provider: "groq" };
    } catch (error) {
      lastError = error;
    }
  }

  if (serverEnv.ENABLE_GATEWAY_FALLBACK === "true" &&
      serverEnv.LOVABLE_AI_GATEWAY_URL &&
      serverEnv.LOVABLE_AI_GATEWAY_KEY) {
    try {
      const content = await requestOpenAICompatible(
        serverEnv.LOVABLE_AI_GATEWAY_URL,
        serverEnv.LOVABLE_AI_GATEWAY_KEY,
        serverEnv.GROQ_MODEL,
        messages,
      );
      return { content, provider: "gateway" };
    } catch (error) {
      lastError = error;
    }
  }

  throw new Error(lastError instanceof Error ? lastError.message : "Az AI-szolgáltató nem érhető el.");
}

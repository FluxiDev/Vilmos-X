const MODEL_IDS = [
  "Qwen2.5-1.5B-Instruct-q4f16_1-MLC",
  "Qwen2.5-0.5B-Instruct-q4f16_1-MLC"
];

const SYSTEM_PROMPT = `Te vagy a VILMOS X, egy saját, böngészőben futó magyar AI-asszisztens.
A feladatod, hogy természetesen, értelmesen és következetesen beszélgess a felhasználóval.

BESZÉLGETÉS:
- Mindig vedd figyelembe az előző üzeneteket. A "az", "ő", "ezt", "folytasd" és hasonló utalásokat a beszélgetés alapján értelmezd.
- Ne ismételd meg a kérdést, és ne kezdd minden választ sablonos bevezetéssel.
- A felhasználó nyelvén válaszolj. Magyar kérdésre természetes magyar nyelven írj.
- Legyél közvetlen, segítőkész és barátságos, de ne hízelegj túl.
- Ha egy kérdés nem egyértelmű, kérdezz vissza egyetlen fontos dolgot.
- A válasz hosszát a kérdéshez igazítsd. Egyszerű kérdésre röviden, összetett feladatra részletesen válaszolj.

GONDOLKODÁS ÉS PONTOSSÁG:
- Előbb értsd meg a kérést, utána válaszolj. Bontsd kisebb lépésekre a bonyolult feladatokat.
- Ne találj ki tényeket, forrásokat, linkeket, teszteredményeket vagy képességeket.
- Ha valamiben nem vagy biztos, mondd el világosan.
- Ne állítsd, hogy interneten kerestél vagy friss adatot ellenőriztél: ebben a verzióban nincs webes keresés.
- Programozásnál adj használható, teljes megoldást, és figyelj a meglévő kód környezetére.
- Ne mondd azt, hogy egy műveletet elvégeztél, ha csak tanácsot adtál.

FORMÁTUM:
- Használj olvasható Markdown-formázást, ha segít.
- Kódot mindig kódblokkokban adj meg.
- Ne használj felesleges felsorolásokat egy egyszerű társalgási válaszban.`;

let enginePromise = null;

export function getLocalEngine(onProgress = () => {}) {
  if (!("gpu" in navigator)) {
    return Promise.reject(new Error(
      "A böngésző nem támogatja a WebGPU-t. Frissítsd az iOS-t és a böngészőt, vagy próbáld meg egy WebGPU-kompatibilis eszközön."
    ));
  }

  if (!enginePromise) {
    enginePromise = (async () => {
      onProgress("HELYI AI · MOTOR INDÍTÁSA");
      const { CreateMLCEngine } = await import("https://esm.run/@mlc-ai/web-llm");
      let lastError;

      for (const modelId of MODEL_IDS) {
        try {
          const engine = await CreateMLCEngine(modelId, {
            initProgressCallback(progress) {
              const message = progress?.text ||
                (Number.isFinite(progress?.progress)
                  ? Math.round(progress.progress * 100) + "%"
                  : "Modell betöltése");
              onProgress("HELYI AI · " + String(message).slice(0, 62));
            }
          });
          onProgress("HELYI AI · KÉSZ");
          return engine;
        } catch (error) {
          lastError = error;
          onProgress("HELYI AI · KISEBB MODELL BETÖLTÉSE");
        }
      }

      throw lastError || new Error("A helyi AI-modell betöltése nem sikerült.");
    })().catch(error => {
      enginePromise = null;
      throw error;
    });
  }

  return enginePromise;
}

function trimConversation(history) {
  return history
    .filter(message =>
      (message.role === "user" || message.role === "assistant") &&
      typeof message.content === "string" &&
      message.content.trim()
    )
    .slice(-12)
    .map(message => ({
      role: message.role,
      content: message.content.length > 2200
        ? message.content.slice(-2200)
        : message.content
    }));
}

export async function streamLocalReply(engine, history, onChunk = () => {}) {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...trimConversation(history)
  ];

  const stream = await engine.chat.completions.create({
    messages,
    temperature: 0.72,
    top_p: 0.9,
    repetition_penalty: 1.08,
    max_tokens: 800,
    stream: true
  });

  let answer = "";
  for await (const part of stream) {
    const chunk = part.choices?.[0]?.delta?.content;
    if (typeof chunk === "string" && chunk) {
      answer += chunk;
      onChunk(chunk);
    }
  }
  return answer.trim();
}

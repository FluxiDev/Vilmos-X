import assert from "node:assert/strict";
import { test } from "node:test";
import worker, { RateLimiter } from "../src/index.mjs";

const origin = "https://vilmosx.hu";

function makeEnv({ rateLimitStatus = 204 } = {}) {
  return {
    GROQ_API_KEY: "test-only-key",
    RATE_LIMITER: {
      idFromName: (name) => name,
      get: () => ({
        fetch: async () => new Response(null, { status: rateLimitStatus }),
      }),
    },
  };
}

function chatRequest(body, requestOrigin = origin) {
  return new Request("https://api.vilmosx.hu/chat", {
    method: "POST",
    headers: {
      Origin: requestOrigin,
      "Content-Type": "application/json",
      "CF-Connecting-IP": "192.0.2.1",
    },
    body: JSON.stringify(body),
  });
}

test("health endpoint returns status without revealing configuration", async () => {
  const response = await worker.fetch(new Request("https://api.vilmosx.hu/health"), makeEnv());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("chat endpoint rejects unapproved origins", async () => {
  const response = await worker.fetch(chatRequest({ messages: [] }, "https://example.com"), makeEnv());
  assert.equal(response.status, 403);
});

test("chat endpoint validates message shape before contacting Groq", async () => {
  const response = await worker.fetch(chatRequest({ messages: [{ role: "system", content: "no" }] }), makeEnv());
  assert.equal(response.status, 400);
});

test("chat endpoint proxies and streams a valid Groq response", async () => {
  const originalFetch = globalThis.fetch;
  let upstreamUrl = "";
  let authorization = "";
  globalThis.fetch = async (url, options) => {
    upstreamUrl = String(url);
    authorization = new Headers(options.headers).get("Authorization");
    return new Response('data: {"choices":[{"delta":{"content":"Szia!"}}]}\n\ndata: [DONE]\n\n', {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  };
  try {
    const response = await worker.fetch(
      chatRequest({ messages: [{ role: "user", content: "Szia!" }] }),
      makeEnv(),
    );
    assert.equal(response.status, 200);
    assert.equal(upstreamUrl, "https://api.groq.com/openai/v1/chat/completions");
    assert.equal(authorization, "Bearer test-only-key");
    assert.equal(response.headers.get("Content-Type"), "text/event-stream; charset=utf-8");
    assert.match(await response.text(), /Szia!/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("question prompts research the web and pass source context to the language model", async () => {
  const originalFetch = globalThis.fetch;
  let groqMessages = [];
  globalThis.fetch = async (url, options = {}) => {
    const target = String(url);
    if (target.startsWith("https://html.duckduckgo.com/")) {
      return new Response(
        '<div class="result"><a class="result__a" href="https://example.com/vilmos">Példa forrás</a><a class="result__snippet">Hasznos keresési kivonat.</a></div>',
        { status: 200, headers: { "Content-Type": "text/html" } },
      );
    }
    if (target === "https://example.com/vilmos") {
      return new Response("<html><body>" + "Ellenőrizhető háttérinformáció. ".repeat(12) + "</body></html>", {
        status: 200,
        headers: { "Content-Type": "text/html" },
      });
    }
    if (target === "https://api.groq.com/openai/v1/chat/completions") {
      groqMessages = JSON.parse(options.body).messages;
      return new Response('data: {"choices":[{"delta":{"content":"Itt a válasz."}}]}\\n\\ndata: [DONE]\\n\\n', {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      });
    }
    throw new Error("Unexpected request: " + target);
  };
  try {
    const response = await worker.fetch(
      chatRequest({ messages: [{ role: "user", content: "Mi a VILMOS X?" }] }),
      makeEnv(),
    );
    assert.equal(response.status, 200);
    const research = groqMessages.find((message) => message.role === "system" && message.content.includes("INTERNETES KUTATÁSI EREDMÉNYEK"));
    assert.ok(research);
    assert.match(research.content, /https:\\/\\/example\\.com\\/vilmos/);
    assert.match(research.content, /Példa forrás/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat endpoint retries another model when the first Groq model is unavailable", async () => {
  const originalFetch = globalThis.fetch;
  const models = [];
  globalThis.fetch = async (_url, options) => {
    const body = JSON.parse(options.body);
    models.push(body.model);
    if (models.length === 1) return new Response(null, { status: 503 });
    return new Response('data: {"choices":[{"delta":{"content":"Szia!"}}]}\n\ndata: [DONE]\n\n', {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  };
  try {
    const response = await worker.fetch(
      chatRequest({ messages: [{ role: "user", content: "Szia!" }] }),
      makeEnv(),
    );
    assert.equal(response.status, 200);
    assert.deepEqual(models, ["openai/gpt-oss-120b", "qwen/qwen3-32b"]);
    assert.match(await response.text(), /Szia!/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("chat endpoint applies the per-IP rate limit before contacting Groq", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("Groq must not be called for a rate-limited request");
  };
  try {
    const response = await worker.fetch(
      chatRequest({ messages: [{ role: "user", content: "Szia!" }] }),
      makeEnv({ rateLimitStatus: 429 }),
    );
    assert.equal(response.status, 429);
    assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("rate limiter allows eight requests per minute and rejects the ninth", async () => {
  const records = new Map();
  const state = {
    blockConcurrencyWhile: (callback) => callback(),
    storage: {
      get: async (key) => records.get(key),
      put: async (key, value) => records.set(key, value),
    },
  };
  const limiter = new RateLimiter(state);
  for (let i = 0; i < 8; i++) {
    assert.equal((await limiter.fetch()).status, 204);
  }
  const limited = await limiter.fetch();
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("Retry-After")) > 0);
});

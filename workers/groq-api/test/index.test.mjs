import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.mjs";

const origin = "https://vilmosx.hu";
const env = { RATE_LIMITER: { idFromName: () => "test", get: () => ({ fetch: async () => new Response(null, { status: 204 }) }) } };

test("health reports search-only mode without an AI API", async () => {
  const response = await worker.fetch(new Request("https://api.vilmosx.hu/health", { headers: { Origin: origin } }), {});
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.mode, "search-only");
  assert.equal(body.aiApi, false);
});

test("search returns DuckDuckGo results and CORS headers", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).startsWith("https://html.duckduckgo.com/html/")) {
      const html = '<div class="result"><a class="result__a" href="//duckduckgo.com/l/?uddg=https%3A%2F%2Fexample.com%2Farticle">Example article</a><a class="result__snippet">A useful source excerpt.</a></div>';
      return new Response(html, { status: 200, headers: { "Content-Type": "text/html" } });
    }
    if (String(url) === "https://example.com/article") {
      const page = "<html><body><p>This is the full source page text. It provides more context than the short search snippet and should be included in the local model research context.</p></body></html>";
      return new Response(page, { status: 200, headers: { "Content-Type": "text/html" } });
    }
    throw new Error("Unexpected test URL: " + url);
  };
  t.after(() => { globalThis.fetch = originalFetch; });
  const response = await worker.fetch(new Request("https://api.vilmosx.hu/search?q=webgpu", { headers: { Origin: origin, "CF-Connecting-IP": "203.0.113.10" } }), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
  const body = await response.json();
  assert.equal(body.provider, "DuckDuckGo");
  assert.equal(body.results.length, 1);
  assert.equal(body.results[0].title, "Example article");
  assert.equal(body.results[0].url, "https://example.com/article");
  assert.equal(body.results[0].snippet, "A useful source excerpt.");
  assert.match(body.results[0].content, /full source page text/);
});

test("search rejects unapproved origins", async () => {
  const response = await worker.fetch(new Request("https://api.vilmosx.hu/search?q=hello", { headers: { Origin: "https://attacker.example" } }), {});
  assert.equal(response.status, 403);
});

test("search validates query length", async () => {
  const response = await worker.fetch(new Request("https://api.vilmosx.hu/search?q=x", { headers: { Origin: origin } }), {});
  assert.equal(response.status, 400);
});

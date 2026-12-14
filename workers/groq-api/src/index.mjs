const ALLOWED_ORIGINS = new Set([
  "https://vilmosx.hu",
  "https://www.vilmosx.hu",
  "http://localhost:8765",
  "http://127.0.0.1:8765",
]);

function cors(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
  if (ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...cors(origin),
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}


const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

async function digest(value) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function checkRateLimit(request, env) {
  const ip = request.headers.get("CF-Connecting-IP");
  if (!ip || !env.RATE_LIMITER) return new Response(null, { status: 503 });
  const id = env.RATE_LIMITER.idFromName(await digest(ip));
  return env.RATE_LIMITER.get(id).fetch("https://rate-limit/check");
}

function decode(value) {
  return value
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
}

function textOnly(value) {
  return decode(value
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ").trim();
}

function parseResults(html) {
  const blocks = html.match(/<div[^>]*class=["'][^"']*result[^"']*["'][^>]*>[\s\S]*?(?=<div[^>]*class=["'][^"']*result[^"']*["']|$)/gi) || [];
  const results = [];
  for (const block of blocks) {
    const match = block.match(/<a[^>]*class=["'][^"']*result__a[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
    if (!match) continue;
    try {
      const parsed = new URL(decode(match[1]), "https://duckduckgo.com");
      let target = parsed;
      if (parsed.hostname.endsWith("duckduckgo.com") && parsed.searchParams.has("uddg")) {
        target = new URL(parsed.searchParams.get("uddg"));
      }
      if (!["http:", "https:"].includes(target.protocol)) continue;
      const title = textOnly(match[2]).slice(0, 180);
      const snippetMatch = block.match(/class=["'][^"']*result__snippet[^"']*["'][^>]*>([\s\S]*?)<\/[^>]+>/i);
      const snippet = snippetMatch ? textOnly(snippetMatch[1]).slice(0, 450) : "";
      if (title && !results.some(item => item.url === target.href)) {
        results.push({ title, url: target.href, snippet });
      }
      if (results.length >= 6) break;
    } catch { /* Skip malformed search links. */ }
  }
  return results;
}


async function loadPageText(rawUrl) {
  try {
    const target = new URL(rawUrl);
    const host = target.hostname.toLowerCase();
    if (!["http:", "https:"].includes(target.protocol) ||
        host === "localhost" || host.endsWith(".local") || host.endsWith(".internal") ||
        /^\d{1,3}(\.\d{1,3}){3}$/.test(host) || host.includes(":")) return "";
    const response = await fetch(target.href, {
      redirect: "manual",
      headers: { "Accept": "text/html,application/xhtml+xml,text/plain", "User-Agent": "Mozilla/5.0 (compatible; VilmosXResearch/1.0; +https://vilmosx.hu)" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok || response.status >= 300) return "";
    const type = response.headers.get("content-type") || "";
    if (!type.includes("text/html") && !type.includes("text/plain")) return "";
    const length = Number(response.headers.get("content-length") || 0);
    if (length > 1_000_000) return "";
    const html = (await response.text()).slice(0, 300_000);
    return textOnly(html).slice(0, 2600);
  } catch {
    return "";
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      if (!ALLOWED_ORIGINS.has(origin)) return json({ error: "Tiltott eredet." }, 403, origin);
      return new Response(null, { status: 204, headers: cors(origin) });
    }
    if (url.pathname === "/health" && request.method === "GET") {
      return json({ status: "ok", mode: "search-only", aiApi: false }, 200, origin);
    }
    if (url.pathname !== "/search") return json({ error: "Az útvonal nem található." }, 404, origin);
    if (request.method !== "GET") return json({ error: "Nem támogatott metódus." }, 405, origin);
    if (!ALLOWED_ORIGINS.has(origin)) return json({ error: "Tiltott eredet." }, 403, origin);
    let limitResponse;
    try { limitResponse = await checkRateLimit(request, env); }
    catch { return json({ error: "A kereső átmenetileg nem elérhető." }, 503, origin); }
    if (!limitResponse.ok) return json({ error: "Túl sok keresés érkezett. Próbáld újra egy perc múlva." }, limitResponse.status === 429 ? 429 : 503, origin);
    const query = (url.searchParams.get("q") || "").trim();
    if (query.length < 2 || query.length > 400) {
      return json({ error: "A keresés 2–400 karakter hosszú lehet." }, 400, origin);
    }
    try {
      const response = await fetch("https://html.duckduckgo.com/html/?q=" + encodeURIComponent(query), {
        headers: {
          "Accept": "text/html",
          "User-Agent": "Mozilla/5.0 (compatible; VilmosXSearch/1.0; +https://vilmosx.hu)",
        },
        signal: AbortSignal.timeout(9000),
      });
      if (!response.ok) return json({ error: "A kereső jelenleg nem válaszol." }, 502, origin);
      const html = (await response.text()).slice(0, 1_500_000);
      const results = parseResults(html);
      const pageTexts = await Promise.all(results.slice(0, 3).map(item => loadPageText(item.url)));
      results.forEach((item, index) => { item.content = pageTexts[index] || ""; });
      return json({ query, results, provider: "DuckDuckGo" }, 200, origin);
    } catch {
      return json({ error: "A webes keresés időtúllépés miatt nem sikerült." }, 504, origin);
    }
  },
};

export class RateLimiter {
  constructor(state) { this.state = state; }

  async fetch() {
    return this.state.blockConcurrencyWhile(async () => {
      const now = Date.now();
      const requests = (await this.state.storage.get("requests") || []).filter(time => time > now - RATE_WINDOW_MS);
      if (requests.length >= RATE_LIMIT) {
        const retryAfter = Math.max(1, Math.ceil((requests[0] + RATE_WINDOW_MS - now) / 1000));
        await this.state.storage.put("requests", requests);
        return Response.json({ error: "Rate limit exceeded" }, { status: 429, headers: { "Retry-After": String(retryAfter) } });
      }
      requests.push(now);
      await this.state.storage.put("requests", requests);
      return new Response(null, { status: 204 });
    });
  }
}

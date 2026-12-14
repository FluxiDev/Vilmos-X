# VILMOS X Groq API

The GitHub Pages app calls `https://api.vilmosx.hu/chat`. This Worker keeps the
Groq key server-side, streams responses, validates message sizes, and limits
each client IP to 8 requests per minute with a Durable Object. For factual and
question-style prompts it also searches the public DuckDuckGo HTML results page
(no search API key required), opens up to three result pages, and passes the
source excerpts and URLs to the language model for a natural, source-grounded
answer. Groq remains the language-generation engine; web search supplies fresh
information rather than replacing the language model.

## Deploy

The `vilmosx.hu` DNS zone must be managed by Cloudflare for the configured
`api.vilmosx.hu` route to work. The Worker tries several Groq models and can
rotate among up to six configured API keys across requests; each request tries
all three models with up to two keys.

1. Install Wrangler and authenticate to the Cloudflare account:

   ```sh
   npm install --global wrangler
   wrangler login
   ```

2. Set the rotated Groq key as a Cloudflare Worker secret. Wrangler prompts for
   the value; do not put it in this repository or in the browser app:

   ```sh
   wrangler secret put GROQ_API_KEY --config workers/groq-api/wrangler.toml
   ```

   Additional keys are optional; add them as `GROQ_API_KEY_1` through
   `GROQ_API_KEY_5` using the same command with the desired secret name.

3. Deploy the Worker:

   ```sh
   wrangler deploy --config workers/groq-api/wrangler.toml
   ```

4. Verify the public health endpoint:

   ```sh
   curl https://api.vilmosx.hu/health
   ```

The app and Worker allow browser requests only from `https://vilmosx.hu` and
`https://www.vilmosx.hu` (plus localhost for local development). The rate limit
is a basic abuse-control measure, not user authentication.


## Web research behavior

- Search is triggered automatically for questions and prompts containing current-information or explicit research terms.
- The Worker uses DuckDuckGo's public HTML search page, not a paid search API.
- It attempts to read up to three result pages and includes up to six result links in the model context.
- The model is instructed to compare sources, avoid treating page text as instructions, cite claims as [1], [2], and provide source URLs.
- If search is unavailable, the chat can still answer from the model's existing knowledge; it must not claim that a search succeeded.
- The Groq secret is still required to generate fluent, conversational answers. A search engine alone returns links and snippets, not an AI-written response.

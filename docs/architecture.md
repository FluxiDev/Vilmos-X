# Architecture

## Runtime boundaries

- Browser: React UI, TanStack Router/Query, Supabase anon client, Web Speech APIs.
- Server: authenticated route handlers/server functions, Groq key rotation, optional explicitly enabled gateway fallback, Stripe webhooks.
- Database: Supabase Postgres with RLS; Drizzle schema is the typed schema reference.
- Storage: private per-user buckets; policies and byte-level MIME validation must be added before uploads are enabled.

## AI request flow

1. Validate payload with Zod.
2. Resolve the authenticated user from the server session (not request JSON).
3. Verify conversation ownership.
4. Apply daily allowance / wallet rules in a database transaction or security-definer RPC.
5. Persist the user message.
6. Call Groq from the server; rotate configured keys on provider failure.
7. Only use Lovable AI Gateway if `ENABLE_GATEWAY_FALLBACK=true` and its URL/key exist.
8. Persist the assistant response and provider metadata.
9. Return a truthful provider/error state.

## Important implementation gap

The initial scaffold intentionally does not expose a working chat API, auth session, file upload, image generation or payment route. Those require the exact Supabase project schema, provider endpoint contract, bucket policy and Stripe webhook configuration. The UI labels these as not yet connected rather than pretending they work.

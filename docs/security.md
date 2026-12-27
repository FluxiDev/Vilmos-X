# Security checklist

- [ ] Confirm Supabase Auth settings, email confirmation, OAuth redirect URLs and session cookie behavior.
- [ ] Verify every server route derives `user_id` from the verified session.
- [ ] Add ownership checks before reading/updating/deleting conversation records.
- [ ] Add RLS tests using two separate users.
- [ ] Create private storage buckets and enforce user-folder policies.
- [ ] Validate file size, extension, MIME and magic bytes server-side.
- [ ] Keep service-role, Groq and Stripe secrets server-only.
- [ ] Implement rate limits and daily quota accounting atomically.
- [ ] Verify Stripe webhook signatures and idempotency keys.
- [ ] Add CSRF/origin protection where required by the deployment model.
- [ ] Sanitize rendered Markdown; do not inject arbitrary HTML.
- [ ] Add retention/deletion policy for user files and account deletion.

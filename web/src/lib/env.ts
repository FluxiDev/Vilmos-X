import { z } from "zod";

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  GROQ_API_KEYS: z.string().optional(),
  GROQ_MODEL: z.string().default("llama-3.3-70b-versatile"),
  LOVABLE_AI_GATEWAY_URL: z.string().url().optional(),
  LOVABLE_AI_GATEWAY_KEY: z.string().optional(),
  ENABLE_GATEWAY_FALLBACK: z.enum(["true", "false"]).default("false"),
});

export const serverEnv = serverEnvSchema.parse({
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  GROQ_API_KEYS: process.env.GROQ_API_KEYS,
  GROQ_MODEL: process.env.GROQ_MODEL,
  LOVABLE_AI_GATEWAY_URL: process.env.LOVABLE_AI_GATEWAY_URL,
  LOVABLE_AI_GATEWAY_KEY: process.env.LOVABLE_AI_GATEWAY_KEY,
  ENABLE_GATEWAY_FALLBACK: process.env.ENABLE_GATEWAY_FALLBACK,
});

export function getGroqKeys(): string[] {
  return (serverEnv.GROQ_API_KEYS ?? "").split(",").map((key) => key.trim()).filter(Boolean);
}

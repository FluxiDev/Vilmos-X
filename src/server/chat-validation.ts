import { z } from "zod";

export const chatRequestSchema = z.object({
  conversationId: z.string().uuid().optional(),
  message: z.string().trim().min(1).max(20_000),
}).strict();

export type ChatRequest = z.infer<typeof chatRequestSchema>;

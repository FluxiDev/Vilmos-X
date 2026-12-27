import { describe, expect, it } from "vitest";
import { chatRequestSchema } from "../src/server/chat-validation";

describe("chat request validation", () => {
  it("accepts a bounded non-empty message", () => {
    expect(chatRequestSchema.safeParse({ message: "Szia" }).success).toBe(true);
  });
  it("rejects empty and oversized messages", () => {
    expect(chatRequestSchema.safeParse({ message: " " }).success).toBe(false);
    expect(chatRequestSchema.safeParse({ message: "x".repeat(20_001) }).success).toBe(false);
  });
  it("rejects unknown client-controlled fields", () => {
    expect(chatRequestSchema.safeParse({ message: "Szia", userId: "forged" }).success).toBe(false);
  });
});

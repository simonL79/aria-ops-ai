import { describe, expect, it } from "vitest";
import { contentLeadSchema } from "../lib/contentLeadValidation";

describe("public lead validation", () => {
  it("rejects malformed email addresses", () => {
    expect(contentLeadSchema.safeParse({ email: "not-an-email" }).success).toBe(false);
    expect(contentLeadSchema.safeParse({ email: "person+briefing@example.org" }).success).toBe(true);
  });

  it("caps email addresses at 320 characters", () => {
    const email = `${"a".repeat(308)}@example.org`;
    expect(email.length).toBe(320);
    expect(contentLeadSchema.safeParse({ email }).success).toBe(true);
    expect(contentLeadSchema.safeParse({ email: `a${email}` }).success).toBe(false);
  });

  it.each(["name", "source", "tool"])("caps %s at 120 characters", (field) => {
    expect(contentLeadSchema.safeParse({ email: "person@example.org", [field]: "a".repeat(120) }).success).toBe(true);
    expect(contentLeadSchema.safeParse({ email: "person@example.org", [field]: "a".repeat(121) }).success).toBe(false);
  });

  it("normalizes surrounding email whitespace before insertion", () => {
    expect(contentLeadSchema.parse({ email: " person@example.org " }).email).toBe("person@example.org");
  });
});
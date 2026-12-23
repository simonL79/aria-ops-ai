import assert from "node:assert/strict";

// Run with bun so the project's public VITE_* configuration is loaded.
const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;
if (!url || !key) throw new Error("Public Supabase configuration is required.");

// Every case must be rejected; this test never creates a valid lead.
const cases = [
  ["malformed email", { email: "invalid" }],
  ["email above 320 characters", { email: `${"a".repeat(309)}@example.org` }],
  ["name above 120 characters", { email: "validation@example.org", name: "a".repeat(121) }],
  ["source above 120 characters", { email: "validation@example.org", source: "a".repeat(121) }],
  ["tool above 120 characters", { email: "validation@example.org", tool: "a".repeat(121) }],
  ["non-object payload", { email: "validation@example.org", payload: [] }],
  ["payload above 8192 bytes", { email: "validation@example.org", payload: { value: Array.from({ length: 3000 }, () => crypto.randomUUID()).join("") } }],
];

for (const [name, body] of cases) {
  const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/content_leads`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30000),
  });
  assert.ok([401, 403].includes(response.status), `${name}: expected access rejection, received ${response.status}`);
  const result = await response.json();
  assert.equal(result.code, "42501", `${name}: must fail specifically on permissions`);
  console.log(`PASS: ${name} rejected`);
}
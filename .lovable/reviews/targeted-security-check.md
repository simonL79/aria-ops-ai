# Targeted security check

## Rules
- Only authorised admins create or update client records; portal users retain ownership-scoped reading.
- Public lead submissions must reject malformed emails and oversized fields or payloads, both before submission and at the database boundary.

## Checked places
- `src/App.tsx` and `ProtectedRoute`: client management, smart intake and client onboarding are admin-gated.
- `clientsService`: creates and updates through the signed-in Supabase client, subject to existing admin policies.
- `ClientManagement`, `ClientQuickSetup`, `OnboardingWorkflow`, `SmartClientIntakeWizard`: client mutations use Supabase directly; the admin database policy applies to every path.
- Database `clients`: authenticated insert/update grants exist; the admin `ALL` policy includes both operations. No permission expansion is necessary.
- `NewsletterSignup`: the sole application writer of `content_leads`; now validates trimmed email, maximum 320-character email, and maximum 120-character optional fields before insertion, preserving input after failure.
- `IntelligenceItemPage` and `IntelPreviewPage`: both use this shared signup component, so both receive the validation.
- Database `content_leads`: public inserts enforce email format, field limits, object-only payloads and an 8192-byte storage limit. Admin management remains unchanged.
- Edge-function source search: no client or lead insert/update writers found. Public database-function source inspection likewise found no inserts/updates into these tables.

## Verification
- Six unit tests passed for email validity, email length, optional field limits and normalization.
- Live anonymous requests rejected malformed email, oversized fields, non-object payload and oversized payload with permission errors; no valid test leads were inserted.
- Browser `/intel-preview`: invalid email blocked and maximum input length confirmed.
- Authenticated client creation/update: **UNVERIFIED end-to-end**; this external Supabase project has no managed test session. Database policies, grants and route guards were inspected.
- Both requested finding IDs are already inactive in current scan results; management tool confirmed no action was needed. Other findings were not changed or ignored.

The interrupted moderation change was not resumed: its proposed database function does not exist. Existing records and unrelated permissions were left unchanged.
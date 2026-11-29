# Security Boundaries

## Untrusted Remote Assets & Content Packs

- **Content Packs** downloaded over the air are **untrusted inputs**.
- Every pack MUST be parsed against strict JSON schemas and verified for hash integrity before being loaded into the runtime store ([ADR 0025](adr/0025-remote-content-packs-and-channels.md), `scripts/content-validate.mjs`).
- Never execute dynamic JavaScript code from content packs. Packs contain only structured YAML/JSON data, audio clips, and static sprite assets.

## Secrets & Client Isolation

- **RevenueCat Secret Keys & Supabase Service Role Keys** MUST NEVER be bundled into the React Native client or Phaser bundle.
- Only public client keys (e.g. `EXPO_PUBLIC_SUPABASE_ANON_KEY`, `EXPO_PUBLIC_REVENUECAT_KEY`) may be exposed in client code.
- Administrative scripts running in CI/CD access secrets exclusively via environment variables.

## Data Classification & Storage Hygiene

- **Local-First Dog Records:** The dog's name, look, learning attributes, and walk history are stored locally on device in AsyncStorage (`src/shell/dogRecord.ts`, [ADR 0006](adr/0006-local-first-sync.md)).
- **Anonymous Usage Analytics:** PostHog telemetry is anonymous by default ([ADR 0031](adr/0031-anonymous-usage-analytics-on-by-default.md)). Events carry random install IDs; they NEVER attach user email addresses, dog owner real names, precise GPS coordinates, or payment details.
- **Supabase Cloud Sync:** When an account is connected, Supabase Row-Level Security (RLS) policies enforce that users can read and write only their own user-scoped rows.

## Agent Context Boundaries

- Logs, test screenshots, build caches (`bundle/dist/`, `.expo/`), and archived specs (`openspec/changes/archive/`) are excluded from agent context via `.cursorignore` and `.claudeignore` to avoid context window pollution and accidental secret exposure.

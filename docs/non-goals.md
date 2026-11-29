# Non-Goals

To prevent scope creep, architectural drift, and agent over-engineering, the LeadMate product intentionally does **not** build:

- **Generic GPS walking or fitness tracking:** No map route plotting, step counters, distance totals, or "Strava for dogs" social leaderboards. The simulator builds handling reflexes; it does not replace street walking.
- **Veterinary or clinical pharmacological diagnosis:** No medical advice, pharmacological prescription guidance, or clinical anxiety diagnosis. Behavioral science principles taught in lessons are educational and training-oriented only.
- **Real-time online multiplayer or open dog park chat:** No PVP dog encounters, live stranger-to-stranger multiplayer, or unmoderated public discussion forums. Training is a focused, safe, and personal experience.
- **Unseeded or non-deterministic game physics:** No unseeded `Math.random()` in the core simulation engine (`src/sim/`). The simulation must remain 100% pure, seeded, and replayable to ensure verified learning and fair scoring ([ADR 0002](adr/0002-pure-seeded-simulation.md)).
- **Uncurated user-generated content:** No in-app level editors or open public pack sharing. All Content Packs are authored, validated against schema, signed, and distributed through controlled release channels ([ADR 0025](adr/0025-remote-content-packs-and-channels.md)).
- **Passive continuous microphone listening:** The app does not listen to ambient room noise or run background audio classification. Spoken Cues are simulated or explicitly triggered by user interaction.
- **Client-side monetization authority:** No client-side unlocking of plus features without verified RevenueCat purchase entitlements ([ADR 0017](adr/0017-revenuecat-and-offline-subscription-entitlements.md)).

## Scope Rule

If a proposed feature conflicts with any guardrail above, stop and consult a human before drafting an OpenSpec change or modifying `docs/feature-map.md`.

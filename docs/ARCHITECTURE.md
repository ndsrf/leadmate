# System Architecture

LeadMate is an educational dog training simulator built around four cleanly separated layers:

```
┌─────────────────────────────────────────────────────────────────┐
│                     SHELL (React Native / Expo)                 │
│  Navigation · Screens · Audio · AsyncStorage · RevenueCat · Supabase│
└────────────────────────────────┬────────────────────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │ STAGE VIEW (WebView)    │
                    │ bundle/ (Phaser 3 Scene)│
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │ PURE SIMULATION ENGINE  │
                    │ src/sim/ (Fixed-step)   │
                    │ Seeded · Pure · No DOM  │
                    └─────────────────────────┘
```

## 1. Shell Layer (`src/shell/`)

- **Technology:** Expo (React Native 0.88), TypeScript, NativeWind / Tailwind CSS.
- **Responsibilities:**
  - Screen navigation and lifecycle: Onboarding funnel, World Map, Node loop, Debrief, Minigames, Settings.
  - Native platform capabilities: Audio cues, haptics, safe area insets, offline storage.
  - Local-first state management: Dog Record (`dogRecord.ts`), Learning Attributes (`learning.ts`), Rusty Dog penalty (`rusty.ts`).
  - Account sync & billing: Supabase cloud backup, RevenueCat Plus subscription entitlements.
  - Content runtime: Fetches, validates, and mounts remote Content Packs.

## 2. Stage View & Bundle (`bundle/`)

- **Technology:** Phaser 3, Vite, TypeScript, `vite-plugin-singlefile`.
- **Responsibilities:**
  - Hosts the interactive 2D walk canvas inside a single self-contained HTML/JS bundle.
  - Receives the stage configuration and Dog snapshot from the Shell via WebView messaging.
  - Drives rendering (sprites, animations, telegraph rings, camera tracking, isometric depth sorting).
  - Emits the Debrief payload back to the Shell when the Stage concludes.

## 3. Pure Simulation Engine (`src/sim/`)

- **Technology:** Pure TypeScript with zero DOM, zero React Native, and zero Phaser dependencies ([ADR 0002](adr/0002-pure-seeded-simulation.md)).
- **Responsibilities:**
  - Deterministic, fixed-step physical simulation (leash physics, tension ratio, boundary collisions, corner leash wrapping).
  - Canine behavioral state machine: Arousal dynamics, Disengagement timing, Fixation thresholds, Scent Spot attraction.
  - Seeded PRNG: Every stage outcome is 100% reproducible given the same seed and input sequence.
  - Input/Output Contract: Consumes a read-only `DogSnapshot` in, runs the scenario, and produces a normalized `DebriefSummary` out ([ADR 0003](adr/0003-learning-state-snapshot-in-update-out.md)).

## 4. HUD Logic (`src/hud/`)

- **Technology:** Pure mathematical and coordinate transformation utilities.
- **Responsibilities:**
  - Isometric coordinate projections between world space and screen space.
  - Virtual joystick detents and directional deadzones.
  - Marker button layout and responsive scaling.

## 5. Content Pipeline (`content/`, `docs/content/`, `scripts/`)

- **Technology:** YAML schemas, Node.js compilation scripts (`scripts/content-*.mjs`).
- **Responsibilities:**
  - Authors lessons, scenarios, audio mappings, and minigame boards as structured data.
  - Validates packs against JSON schema (`scripts/content-validate.mjs`).
  - Bundles baselines for offline shipping and generates channel-specific OTA releases.

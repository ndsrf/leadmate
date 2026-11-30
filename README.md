# LeadMate

> *Train the human. Calm the dog.*

A "flight simulator" for dog owners: short simulated walks build leash-handling reflexes and timing.

## Vision

**A world where every dog walk is a calm walk.** Anyone, in any city, should have the confidence and
the reflexes to walk their dog without pulling, fear or drama. "My dog is reactive" should stop being
a life sentence and become a solved problem.

## Mission

**Make dog training a skill you practise the way pilots learn to fly: in a simulator.** LeadMate gives
Handlers a safe, repeatable and fun environment to build timing, dog-reading and leash handling, so they
arrive on the street already trained. Short sessions, immediate feedback, measurable progress. No risk
for you, no stress for your dog.

## Who we are

Pilots don't learn to land with 200 passengers on board. Dog owners do: they learn through tugs, barks
and the odd skateboarder. We are building the fix.

- **Problem:** millions of reactive dogs and frustrated humans, and training that depends on expensive
  classes, impossible schedules and theory that never gets practised.
- **Solution:** a simulator with real leash physics, Dogs that learn and remember you, Worlds that scale
  in difficulty, and a four-step learning loop: **Theory Primer → Checkpoint → Interactive Simulation → Debrief**.
- **Habit:** daily Streak, "El Paseo del Día" and the Walk Diary turn five minutes a day into a better
  life together.
- **Moat:** a pure, seeded, reproducible simulation; a Content Pack engine that ships lessons without a
  store release; and an Arousal-driven Dog model instead of scripted tricks.
- **Culture:** animal behaviour science, game design and obsessive engineering. We think in reflexes,
  not screens.

## Status

Terms (Handler, Dog, Stage, Tension Ratio, Poste, Marker…) follow [`GLOSSARY.md`](GLOSSARY.md).

`base-leadmate` is the first playable slice: one Stage, a walk to a final waypoint where a skateboarder
Distractor makes the Dog fixate, and a Marker to press when the Dog disengages. `training-loop-and-learning`
adds the Node loop (Theory Primer, Checkpoint, Interactive Simulation, Debrief), a Dog that learns and
persists, Arousal-driven Fixation, Equipment, the Cue and Voice Packs. `engagement-and-worlds` adds the
four Worlds, solid Boundaries with corner leash wraps and Visual Shields, the Reaction Tiers (Calm, Alert,
Reactive) with dog vocalizations, Sintonía, Go Sniff, the second Cue ("Leave It"), the Walk Diary with the
daily Streak and "El Paseo del Día" (Daily Stage).

## AI-Native Engineering & Context Architecture

LeadMate is developed following an **enforceable, deterministic AI-native engineering workflow**. Context, guardrails, verification, and living specifications exist as version-controlled code rather than stale prose.

```mermaid
flowchart LR
    A["1. Explore & Propose<br/>Specs · Glossary · grill-with-docs"] --> B["2. Guardrailed Apply<br/>Hook · lint-docs · tsc"]
    B --> C["3. Multi-Layer Verify<br/>Unit · Sim Purity · Baseline Parity"]
    C --> D["4. Review & Archive<br/>Two-axis code-review · CODEOWNERS"]
    D --> E["5. Evals & Telemetry<br/>PostHog Telemetry · Content Validation"]
```

### 1. Three-Tier Documentation Taxonomy

1. **Tier 1 — In-Repo Source of Truth (Distilled & Enforceable):**
   - **Product & Domain:** [`docs/feature-map.md`](docs/feature-map.md) (1:1 anchor to living specs), [`GLOSSARY.md`](GLOSSARY.md) (canonical terms + banned synonyms), [`docs/personas.md`](docs/personas.md) (`@persona:` tags), [`docs/non-goals.md`](docs/non-goals.md), [`openspec/specs/`](openspec/specs/) (60 living specifications).
   - **Security & Metrics:** [`docs/security-boundaries.md`](docs/security-boundaries.md) (data classification, PII hygiene), [`docs/metrics-taxonomy.md`](docs/metrics-taxonomy.md) (canonical outcome events).
   - **Architecture & Rules:** [`AGENTS.md`](AGENTS.md) (operating rules & gates), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/adr/`](docs/adr/) (37+ architecture decision records), [`docs/error-catalog.md`](docs/error-catalog.md), [`docs/runbooks/`](docs/runbooks/).
2. **Tier 2 — Auto-Generated Views (Never Maintained by Hand):**
   - Single-file simulation bundle (`bundle/dist/index.html`), compiled HUD tokens (`bundle/src/tokens.generated.ts`), embedded simulation wrapper (`src/shell/simHtml.generated.ts`), and baseline verification hashes (`src/shell/content/baselineHashes.generated.ts`).
3. **Tier 3 — External Enterprise Systems (Fluid, Operational, Commercial):**
   - Kept out of Git to preserve agent context bandwidth (Jira/Linear issue trackers, raw research decks, app store analytics, cloud monitoring).

### 2. Two-Ring Guardrails

- **Ring 1 — Pre-Tool Hooks & Git Protection (Before Execution):**
  - [`.agents/hooks/pre-tool-guard.sh`](.agents/hooks/pre-tool-guard.sh) intercepts tool calls before execution. It prevents reward hacking by blocking edits to verification harnesses (`scripts/capture-portrait-evidence.mjs`, `scripts/content-validate.mjs`, `test/`) without explicit human approval (`ALLOW_VERIFY_EDIT=1`), and blocks creating spec folders that are not anchored in `docs/feature-map.md`.
  - [`.github/CODEOWNERS`](.github/CODEOWNERS) enforces review on core specifications, docs, hooks, and verification scripts.
  - [`.cursorignore`](.cursorignore) and [`.claudeignore`](.claudeignore) shield agent context windows from archived specs, caches, and large media.
- **Ring 2 — Static Analysis & Quality Gates (After Write):**
  - **Doc Linting (`npm run lint:docs`):** Enforces 1:1 bi-directional parity between `docs/feature-map.md` and `openspec/specs/`, checks that any specs citing personas reference valid `@persona:` tags, and rejects banned synonyms from `GLOSSARY.md`.
  - **Type Safety (`npm run typecheck`):** Strict TypeScript validation across both the React Native Expo shell and the Phaser 3 bundle.
  - **Pure Simulation Invariants (`src/sim/purity.test.ts`):** Guarantees zero DOM, zero React Native, and zero unseeded randomness in `src/sim/`.

### 3. Deterministic Verification Stack & Model-Based Testing

LeadMate employs a multi-tiered verification stack combining deterministic unit tests, generative property testing, and an agent-facing verification CLI:

```mermaid
flowchart TD
    A["1. Unit Tests (Jest)<br/>Math · Geometry · Screen state"] --> B["2. Model-Based Invariants (fast-check)<br/>Leash bounds · Milestone floors · Random walks"]
    B --> C["3. Verification CLI (Playwright)<br/>tools/leadmate-verify/ · JSON Snapshots · Traces"]
    C --> D["4. Baseline Integrity Checks<br/>Content Schemas · Bundle Hashes"]
```

1. **Model-Based Invariant Testing (`npm run test:model` via `fast-check`):**
   - **Leash Physics (`src/sim/leash.model.test.ts`):** Fuzzes hundreds of randomized 2D coordinate configurations, asserting that `tensionRatio` is strictly finite, non-negative, never `NaN`, and that tension states (`slack`, `taut`, `rigid`) partition without gaps.
   - **Learning Model (`src/shell/learning.model.test.ts`):** Simulates random generative sequences of walk debrief payloads, proving that Learning Attributes remain bounded in $[0, 1]$ and that once an attribute reaches a milestone floor ($\ge 0.33, \ge 0.66$), it can **never** regress below that floor.
2. **Headless Verification CLI (`npm run verify:cli`):**
   - A token-efficient Playwright wrapper (`tools/leadmate-verify/index.mjs`) that drives the simulation headlessly or interactively, and inspects both the simulation and the shell app:
     ```bash
     # Check simulation state snapshot
     npm run verify:cli -- status --snapshot

     # Move freely in simulator (cardinal keys or 2D vector joystick)
     npm run verify:cli -- move --direction forward --seconds 1.5 --snapshot
     npm run verify:cli -- move --direction 0.5,0.5 --seconds 1.0 --snapshot

     # Call cues or mark in simulator
     npm run verify:cli -- cue --cue lets-go --snapshot
     npm run verify:cli -- mark --snapshot

     # Inspect outside the simulator (Expo web shell: local storage, dog record, UI text)
     npm run verify:cli -- shell --snapshot

     # Launch interactive play window (play with simulator or web shell)
     npm run verify:cli -- play --target sim
     npm run verify:cli -- play --target shell
     ```
   - Emits clean JSON snapshots (simulation tick, reaction tier, dog mode, handler/dog positions, distance walked, tension ratio) alongside optional PNG screenshots (`--screenshot <path>`) and Playwright trace ZIPs (`--trace <path>`).

### 4. Agent Operating Rules

Every agent operating in this repository must follow [`AGENTS.md`](AGENTS.md) and pass all gates in `npm run check` before changes are considered done. Pull requests must use [`.github/pull_request_template.md`](.github/pull_request_template.md) with explicit **AI Assistance** disclosures and verification evidence.

## Commands Reference

The table below summarizes all primary `npm` scripts available in the repository:

### Quality Gates & Verification

| Goal | Command | Details |
| --- | --- | --- |
| **Run all quality gates** | `npm run check` | Doc linting + bundle embed + typecheck + full test suite |
| **Doc governance linting** | `npm run lint:docs` | Verifies glossary terms, persona tags, and 1:1 spec anchoring |
| **Fast model-based tests** | `npm run test:model` | `fast-check` generative property invariant tests (`*.model.test.ts`) |
| **Headless verification CLI** | `npm run verify:cli -- status --snapshot` | Drives simulation (move, cue, mark) or shell in Playwright |
| **Interactive play session** | `npm run verify:cli -- play --target sim` | Opens interactive window to play in simulator or web shell |
| **Typecheck shell & bundle** | `npm run typecheck` | Validates TypeScript across Expo shell and Phaser bundle |
| **Run unit & integration tests** | `npm test` | Runs the full Jest test suite (3,900+ tests) |

### Development & Simulation

| Goal | Command | Details |
| --- | --- | --- |
| **Local simulation preview** | `npm run sim:dev` | Starts Vite dev server on `http://localhost:5173` for pure bundle |
| **Build simulation bundle** | `npm run sim:build` | Generates HUD tokens and compiles single-file bundle |
| **Embed simulation in shell** | `npm run sim:embed` | Compiles and inlines bundle into React Native asset storage |
| **Render HUD art tokens** | `npm run art:hud` | Generates HUD art SVG and pixel tokens |

### Running the App Shell

| Goal | Command | Details |
| --- | --- | --- |
| **Run shell in desktop web** | `npm run web` | Launches Expo web in browser with bundle in iframe |
| **Start Expo dev server** | `npm start` | Builds beta content, embeds sim, and starts Expo Metro |
| **Run on Android dev build** | `npm run android` | Embeds sim and launches Android dev build |
| **Run on iOS dev build** | `npm run ios` | Embeds sim and launches iOS dev build |

### Content Packs & Release Pipeline

| Goal | Command | Details |
| --- | --- | --- |
| **Validate content pack schemas** | `npm run content:validate` | Validates lessons, scenarios, and audio against YAML schemas |
| **Build content pack manifests** | `npm run content:build` | Compiles content-addressed hashed files into `dist/content/` |
| **Watch content during editing** | `npm run content:watch` | Auto-recompiles content packs on file edits |
| **Promote content to stable** | `npm run content:promote` | Promotes beta content to stable and regenerates baseline |
| **Publish to remote storage** | `npm run content:publish` | Uploads hashed files and `latest.json` pointer to Supabase |
| **Pre-release integrity check** | `npm run content:release-check` | Comprehensive validation of packs before store releases |
| **Regenerate simulation baseline** | `npm run gen:baseline` | Generates deterministic simulation baseline hashes |
| **Package media assets** | `npm run gen:pack-media` | Packages audio and sprite media for distribution |
| **Full release preparation** | `npm run release:prepare` | Complete automated release preparation gate |

## Layout

| Path | What |
| --- | --- |
| `App.tsx`, `src/shell/` | Expo (React Native + NativeWind) shell: loads the simulation, shows results and the Resume overlay |
| `bundle/` | Phaser 3 bundle (Vite, single file): scene, HUD, input. Runs in a browser tab and in the shell's WebView |
| `src/sim/` | Pure, seeded, fixed-step simulation logic (no Phaser, no `Math.random`, no storage) — see [ADR 0002](docs/adr/0002-pure-seeded-simulation.md). `learning.ts` holds the read-only snapshot a Stage receives ([ADR 0003](docs/adr/0003-learning-state-snapshot-in-update-out.md)) |
| `src/shell/` (logic) | Pure shell logic, tested without React Native: `learning.ts` (`updateLearning`, Trigger Profile lowering, posture), `dogRecord.ts` (the versioned local Dog record), `rusty.ts` and `useRustyDog.ts` (Rusty Dog, decided for each App Session), `voice.ts` (Voice Packs, Cue resolution), `nodes/` (Node data, state machine, Poste practice Minigame, initial content) |
| `src/shell/` (engagement) | `world.ts` (`WorldDef`, sequential unlocking), `streak.ts` (daily Streak, Walk Diary entries), `daily.ts` (date seed, Daily Stage generator and lifecycle), `vocalize.ts` (dog sounds with a 2 s repeat cooldown), `nodes/scenarios.ts` (the Stages of Worlds 1-4 as data), `nodes/doorbellMat.ts` (World 1 timing Minigame) |
| `src/shell/screens/` | Splash, first-run funnel (Welcome, Dog name and look, Taste Stage with its Payoff, Dog setup, Diagnostic, Plan, guided first Stage, Paywall), World Map (Streak flame, Daily card, Settings gear), Node steps, Debrief with the Walk Diary, Minigames, Daily result and Settings (with Reset progress) |
| `src/sim/` (engagement) | `geometry.ts` (walls, sliding, line of sight, corner leash path), `scenery.ts` (scenery sets and the density validator) |
| `src/hud/` | Pure HUD logic: isometric projection, joystick detents, keyboard mapping, text fitting, Cue/Go Sniff button layout, Dog pose |
| `src/i18n/` | Text catalog and lookup |
| `docs/content/` | Content authoring: [Content Pack format](content/FORMAT.md) (files, schema, channels, promote/publish), [writing a theory Lesson](docs/content/lesson-guide.md) (voice, method rules, the teaching pattern, illustrations, Checkpoint questions) |
| `docs/adr/` | Decisions: [Phaser in a WebView](docs/adr/0001-phaser-in-webview.md), [pure seeded simulation](docs/adr/0002-pure-seeded-simulation.md), [learning snapshot in, update out](docs/adr/0003-learning-state-snapshot-in-update-out.md), [Arousal causes Fixation](docs/adr/0004-arousal-causes-fixation.md), [Stars merge by max](docs/adr/0007-stars-merge-by-max.md) |

## Running

```bash
npm install

# 1. the simulation bundle (port 5173) — open http://localhost:5173 to play it on its own
npm run sim:dev

# 2. the app shell
npm run web          # desktop browser (the bundle runs in an iframe)
npx expo start       # then scan the QR code with Expo Go on Android / iPhone (no ads or store billing; see Build options)
```

On a phone the shell loads the simulation embedded in the app (built by `npm run sim:embed`, which
`npm start` runs first), so no second server or tunnel is needed and Expo `--tunnel` works. After
changing code under `bundle/` or `src/sim/`, run `npm run sim:embed` and reload the app. To load a live
dev server instead, set `EXPO_PUBLIC_SIM_URL` (for example `http://<LAN IP>:5173`).

### Build options

Each way of running the app gives you a different set of native features. Choose by what you need to test:

| Build | Command | Real ads | Real store billing | Use it for |
| --- | --- | --- | --- | --- |
| Web | `npm run web` | No (mock) | No (mock) | Fast UI and logic work, dev seeds, scripted browser checks |
| Expo Go | `npm start`, then scan the QR code | No (mock) | No (mock) | Quick checks on a phone with no native build |
| Development build | `npx expo run:android` / `npx expo run:ios` | Yes (Google test ads) | Yes (sandbox) | Ads, purchases and anything else that needs native modules |
| Release build | `eas build --profile production` | Yes (your AdMob units) | Yes | Store submissions and internal testing tracks |

Expo Go only contains Expo's own native modules. `react-native-google-mobile-ads` and
`react-native-purchases` are not among them, so in Expo Go (and on web) the app quietly uses
`MockAdService` and `MockBillingService` instead, and nothing crashes.

A development build compiles the app with every native module in `package.json` and the config plugins in
`app.json`. `npx expo run:android` needs the Android SDK (and a device or emulator); `npx expo run:ios`
needs macOS with Xcode. It generates the `android/` / `ios/` folders, which are not committed. Rebuild
after adding a native module or changing a plugin in `app.json`; JavaScript changes reload over Metro as
usual. To build in the cloud instead, set up EAS once with `npx eas build:configure` (the repo has no
`eas.json` yet) and run `eas build --profile development --platform android`. Installing
`expo-dev-client` (`npx expo install expo-dev-client`) adds the dev menu and launcher to these builds.

### Skipping onboarding in development (web)

In a development web build, add `?seed=lessons` to the shell address to open a Dog that has finished
onboarding, so you can test the Theory Library without going through the funnel:

| Address | Result |
| --- | --- |
| `http://localhost:8081/?seed=lessons` | Finished Dog on Day 3 (Lesson 1 is "for today", the Biblioteca chip shows its dot) |
| `http://localhost:8081/?seed=lessons&day=N` | Same, on Day N (1 to 60), for example `day=1` or `day=5` to check the catch-up queue |

The seed answers only the first read of the Dog record on page load; later changes (such as reading a
Lesson) are saved to the browser's local storage as usual. Reload the seeded address to start again from
the seed. It is ignored in production builds and on a phone (`src/shell/devSeed.ts`).

```bash
npm test             # Jest: simulation, HUD logic, catalog
npm run typecheck    # shell and bundle
npm run sim:build    # single-file bundle in bundle/dist/index.html
```

### Controls

- **Touch:** left thumb = analog joystick (dead zone = stand still / Poste; soft detents at walk and quick),
  right thumb = Marker button, with the Cue button(s) just above it ("Leave It" beside "Let's Go" in World 3+),
  and the contextual Go Sniff button beside the Marker while it is on offer.
- **Desktop (debug):** `W`/`A`/`S`/`D` move at walk strength (`W` is forward along the route, up-right on
  screen), `2` replaces `W` for quick forward movement, `Space` or `M` is the Marker, `C` is "Let's Go", `L` is
  "Leave It" and `N` is Go Sniff.

The thin bar at the bottom of the Stage is the Dog's Arousal (no text; green, then yellow, then red).

### Scripted browser checks

`scripts/` has headless-Chrome scripts used to verify behavior (they need `npm run sim:dev`, and
`npm run web` for the shell one): `play.mjs` (keyboard play-through), `touch.mjs` (phone-sized touch
emulation, including the Cue button and the portrait layout), `shell.mjs` (the web shell end to end: Poste
practice, a walking Node with a Cue, pause/Resume, Debrief, settings, Rusty Dog), `worlds.mjs` (the World
scenarios in the standalone page: walls and scenery, Reaction Tiers, Sintonía, Go Sniff, both Cues, the Daily
Stage) and `playtest.mjs` (the engagement features end to end in the web shell: World unlocking, both World 1
Minigames, Walk Diary and Streak, Daily Stage and its replay; takes a viewport size, so it also runs phone-sized).
`power.mjs` is the power regression check: at most 33 loop wakeups/s and 30 frames/s while playing, the same
simulation steps/s as display-paced frames, no Phaser audio engine, and zero wakeups and frames while the Stage is
paused, ended, suspended by the shell (`suspend`/`wake`) or hidden (run `node scripts/power.mjs [url]`; it also
prints the display-paced and old unlimited-loop numbers as a baseline). Open the standalone page with `?perf=1` for
a live readout of loop wakeups/s (`wakes`: every timer or requestAnimationFrame callback, also the ones the fps
limit skips), frames/s, simulation steps/s and ms per frame; `window.__leadmate.perf` has the same counters. On a
device, point the shell at it with `EXPO_PUBLIC_SIM_URL=http://<your-ip>:5173/?perf=1`.
The Stage loop is paced by a 30 Hz timer (`PACE_WITH_TIMER` in `bundle/main.ts`), so a 90/120 Hz display does
not wake it at its refresh rate; set it to `false` if a device judders. `?pace=raf` (display-paced) or
`?pace=timer` in the page address overrides it without rebuilding, for a side-by-side check.
`scenery-shots.mjs <outDir> [url]` screenshots each scenery theme with the simulation frozen and checks that
generated textures do not pile up across Stage restarts; `node scripts/scenery-shots.mjs --diff <dirA> <dirB>`
compares two runs (at most 0.5% of pixels may differ by more than 24 per channel).
`gen-dog-sounds.mjs` regenerates the placeholder dog vocalizations in `assets/dog/`.

## Simulation → shell contract

The shell sends `ShellMessage`s and receives `BundleMessage`s (`src/sim/messages.ts`) as JSON over
`postMessage` (WebView bridge on native, `window.postMessage` between iframe and page on web). The
payload has the same shape in both.

```ts
// shell → bundle
{ type: 'start', seed?: number, catalog?: Catalog, scenario?: Partial<ScenarioConfig> }
{ type: 'pause' } | { type: 'resume' } | { type: 'suspend' } | { type: 'wake' }

// bundle → shell
{ type: 'ready' } | { type: 'paused' } | { type: 'error', message: string }
{ type: 'debrief', payload: SimulationDebriefPayload }
{ type: 'playCue', cueType?: 'lets-go' | 'leave-it' } // a Cue took effect; the shell picks the file and plays it (fire and forget)
{ type: 'reaction-tier-change', tier: 'calm' | 'alert' | 'reactive', time: number } // the shell plays a whine/growl or a bark
{ type: 'countdown', secondsLeft: number } // only with `scenario.countdown` (the warm-up walk): sent when the whole second changes, 0 when time is up
```

```ts
interface SimulationDebriefPayload {
  durationSeconds: number;
  slackPercentage: number;   // share of Stage time Slack / Taut / Rigid Pull; the three sum to 100
  tautPercentage: number;
  pullPercentage: number;
  markerAccuracyMs?: number; // Marker press minus Disengagement, ms; absent when there was no hit
  markerHits: number;
  markerMisses: number;
  reactiveMarkers: number;   // presses while the Dog was fixated or in Rigid Pull
  missedOpportunities: number; // the Distractor left before the Dog disengaged
  checkInHits: number;       // presses while the Dog was looking at the Handler (glance or after a turn)
  followMarks: number;       // Check-in hits on a look after the Dog followed a turn
  posteSuccesses: number;    // stops at the leash limit during which a Fixation ended in a Disengagement
  harshStops: number;        // abrupt stops at the leash limit with the Dog moving outward
  peakArousalScore: number;  // highest Arousal the Dog reached, 0-100, unscaled
  calmEncounters: Partial<Record<DistractorKind, number>>; // Disengagement + Marker hit, per Distractor kind
  marksUsed: number;         // every Marker press spends one Mark, hit or not
  markBudget: number;        // Marks available in the Stage (default 5)
  seed: number;              // same seed + same inputs → same Stage and payload
  sintoniaTimeSeconds: number; // seconds of active Sintonía
  goSniffs: number;          // Go Sniffs the Handler started
  handlingScore: number;     // 0-1000 composite, see below
}
```

`runScripted(seed, inputs)` in `src/sim/harness.ts` plays a Stage without rendering, which is how
the tests replay a seed. The same seed, inputs **and `scenario.learning` snapshot** give the same payload.

### Learning snapshot (`scenario.learning`)

```ts
interface LearningSnapshot {
  attributes: { reconnectionLatency; reactivityThreshold; followChance; checkInFrequency }; // progress 0-1
  triggerProfile: Record<'child' | 'bicycle' | 'dog' | 'skateboard' | 'food' | 'other', 0 | 1 | 2 | 3>;
  equipment: 'collar' | 'harness';
  capacityMultiplier: number; // session only (Rusty Dog skipped = 0.8)
  posture: 0 | 1 | 2;         // visual only
}
```

The shell builds it from the Dog record (`toSnapshot`), runs the Stage, and applies the payload with the pure
`updateLearning` / `updateTriggerProfile` (`src/shell/learning.ts`). `ranges` in `src/sim/config.ts` says how
progress becomes seconds, Arousal and intervals. Arousal (0-100, starts at 0 every Stage) rises by
`k * (v / d) * TriggerFactor` per second near a Distractor and during Rigid Pull, and Fixation starts when it
reaches the Dog's reactivity threshold ([ADR 0004](docs/adr/0004-arousal-causes-fixation.md)).

### Engagement and Worlds

- **Reaction Tiers** come from Arousal against the reactivity threshold `T`: Calm below `0.6 T`, Alert up to `T`,
  Reactive from `T`. An Alert Dog slows a little; a Reactive Dog barks and lunges (`+1.5 m/s²` toward the
  Distractor) and braces against the leash so Rigid Pull stays; a Marker pressed then is a `marker-reactive`,
  with no credit (the Reward Window after a Disengagement still counts). Every change is a
  `reaction-tier-change` event, forwarded over the bridge.
- **Sintonía** starts after 2 s with the leash Slack, the Handler faster than 0.4 m/s and turning at 0.2-1.8 rad/s
  (summed over the last 0.5 s), and ends at once on Taut, a stop or a reversal over 90°. It is feedback and
  telemetry only: it never changes the physics.
- **Go Sniff** is offered for 3 s once a Disengagement's Reward Window is over (World 2+, leash Slack): 4 s at
  0.4 m/s with Arousal decaying 3× faster, ended early by Taut or Arousal 0.
- **Cues:** `scenario.cues` lists the buttons on the HUD. "Leave It" works on food (`salience`, stationary) and
  lets the Dog go at once; "Let's Go" on everything that moves. The other one is ineffective (`cue-mismatch`).
- **Geometry:** `scenario.waypoints` (corridor points before `waypoint`), `walls` (block movement along their
  normal, break line of sight, leash wraps around their corners) and `scenery` (props; a `visualShield` prop such
  as a parked car breaks line of sight too). `moreDistractors` is a schedule, with `spawnAtSeconds` for timed spawns.
  `validateScenario` (`src/sim/scenery.ts`) checks the geometry, that props match the theme and the density
  rule: one prop per 5 m of route, at least 8.
- **Handling score** (`handlingScore` in `payload.ts`, [ADR 0005](docs/adr/0005-daily-stage-leaderboard-scoring.md)):
  Composure `(100 - peak Arousal) / 100 × 400`, Slack share `× 300`, Marker accuracy `× 200` (full at 0 ms, none at
  1100 ms; full when there was no encounter), Sintonía `× 100` (full at 40% of the Stage).
- **Daily Stage** (`src/shell/daily.ts`): `generateDailyStage('YYYY-MM-DD')` builds the same corridor, walls and
  Distractor schedule for a local date, and the same date also fixes the simulation seed. Finishing it keeps the
  best score of the day, credits the Streak on the first clear and clears the Rusty Dog for the session; it
  never touches Learning Attributes, the Trigger Profile, posture, completed Nodes or the last-Stage date.
- **Streak** (`src/shell/streak.ts`): consecutive local days with a Node Debrief, a Walk Diary answer or a Daily
  Stage; a missed day starts again at 1 and never changes the Dog.
- **Worlds** (`src/shell/world.ts`): World N+1 opens when every Node of World N is in `completedNodes`.

### Voice Packs and audio

`src/shell/voice.ts` lists the Voice Packs, each with one Cue per supported language (`SUPPORTED_LANGUAGES`).
`resolveCue` picks the user's own recording for the active language, else the pack's Cue. The files in
`assets/voice/` are **placeholder tones**; the dog sounds in `assets/dog/` are synthesized placeholders too
(`node scripts/gen-dog-sounds.mjs`). Replace the Cue files with spoken recordings under the same names
(`lets-go.es.wav`, `aqui.es.wav`) and add a file per language when a language is added. Custom Cues are recorded
in settings (2 s, microphone permission) and stay on the device.

All tunables (leash length, speeds, trigger radius, calm period, Reward Window…) are in
`src/sim/config.ts`.

## Accounts and sync (Supabase)

The app is local-first: the Dog record in local storage is the source of truth, and the account only replicates it ([ADR 0006](docs/adr/0006-local-first-sync.md)). With no backend configured the app and `npm test` run unchanged.

Setup of a backend:

1. Create a Supabase project.
2. Apply the schema in `supabase/migrations/` (`supabase link --project-ref <ref>` then `supabase db push`). It creates `dogs` and `level_configs` with row-level security.
3. Deploy the account-deletion function: `supabase functions deploy delete-account`.
4. In Authentication, keep email confirmations on. Unverified accounts sync for 7 days, then pause until verified.
5. Copy `.env.example` to `.env.local` and set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` (Project settings, API). Restart Expo so the values are inlined.
6. Optional remote level configs: insert rows into `level_configs` with `published = true`. The app validates each one and falls back to the bundled config when it is invalid; Daily Stages never use them.

Row-level security checks run with `supabase test db` (needs Docker); `src/shell/sync/schema.test.ts` also checks the migration text in the normal test run.

Rollback: unset the two environment variables and rebuild. The app goes back to local-only with no data lost. Signed-in users keep their local Dog; the cloud rows stay until the account is deleted in the app.

## Lesson Animations

Lessons can show short silent clips of our own (Lesson Animations), hosted outside the app and fetched only when the
user taps play ([ADR 0016](docs/adr/0016-hosted-lesson-animations-and-youtube-origin.md)). With
`EXPO_PUBLIC_MEDIA_BASE` empty, Lessons simply leave them out. The clips are made with the prompt book,
[`docs/content/lesson-animation-prompts.md`](docs/content/lesson-animation-prompts.md).

1. The public bucket `lesson-media` is created by `supabase db push` (migration
   `20261031000000_lesson_media_bucket.sql`; MP4 and JSON only, at most 5 MB each). Upload into its `animations/`
   folder.
2. Export each clip as the prompt book says (`ffmpeg … -an … <key>.mp4`), measure its timeline with the prompt
   book's timing prompt and save it to `docs/content/animations/<key>.json` (`npx jest src/shell/lessons` must pass).
   Upload both files, `lesson-media/animations/<key>.mp4` and `lesson-media/animations/<key>.json`, with cache control
   `3600` (`cache-control: max-age=3600`). To replace a clip, overwrite both objects; users get them within the hour,
   without an app release. Without its `.json` a clip still plays, only without subtitles.
3. Set `EXPO_PUBLIC_MEDIA_BASE=https://<project-ref>.supabase.co/storage/v1/object/public/lesson-media` in
   `.env.local` (and in the EAS environment), then restart Expo so it is inlined. Any other static https host works
   the same; the app adds `/animations/<key>.mp4`.
4. Clips play with `expo-video`, a native module: rebuild the dev client (`npx expo run:android` / `run:ios`, or a new
   EAS development build) after pulling this change. Expo Go already includes it.

The YouTube videos of Lessons play on phones from a small page at a fixed origin, `APP_ORIGIN` in
`src/shell/ui/media.ts`, set to our Supabase project origin (`https://fmtcbwhmawhwvjxptjod.supabase.co`), a domain
we control. If the project ever moves, update it there; never point it at a domain we do not own.

## In-App Subscriptions (RevenueCat & StoreKit / Google Play)

LeadMate Plus subscriptions (Annual and Monthly) are powered by RevenueCat, synchronizing store receipts with Supabase accounts while preserving local offline continuity ([ADR 0017](docs/adr/0017-revenuecat-and-offline-subscription-entitlements.md)).

### Environment Variables

Add your public API keys to `.env.local` (or CI build secrets):

```bash
EXPO_PUBLIC_REVENUECAT_APPLE_KEY=appl_...
EXPO_PUBLIC_REVENUECAT_GOOGLE_KEY=goog_...
```

When building or running in environments where native purchases are unavailable (such as desktop browsers, Expo Go, or unit tests), `getBillingService()` automatically falls back to `MockBillingService` without crashing or throwing errors. For native store billing, use development builds (`npx expo run:ios` / `npx expo run:android`).

### Testing & Sandbox Workflows

- **iOS Local StoreKit Testing:** In Xcode, attach a `.storekit` configuration file under **Edit Scheme > Run > Options > StoreKit Configuration** containing products `leadmate_plus_annual` and `leadmate_plus_monthly`. Use accelerated renewal rates to verify renewal, expiration, and offline grace behavior.
- **Android Google Play Testing:** Set up License Testers in Google Play Console with response `RESPOND_NORMALLY` and install the app from an Internal Testing track.
- **Purchase Restoration:** Apple App Store Review requires paywalls to include a "Restaurar compras" action. This is available on `PaywallScreen`, `ValueRecapScreen`, and `SettingsModal`.
- **Account Deletion Compliance:** Per App Store Review Guideline 5.1.1(v), account deletion warns users that deleting their Supabase profile does not cancel recurring store subscriptions and directs them to system subscription settings.

### Testing purchases

The RevenueCat Test Store key (`test_…`) only works in a **debug** build and closes a release build such as the
`preview` APK. Use the `development` EAS profile (`eas build --profile development --platform android`), install it,
and run `npx expo start --dev-client`. Purchases are then simulated. The paywall shows the plans only once the trial
has expired: in Settings (development build or after the 7-tap unlock) use "Caducar prueba" and "Reiniciar prueba".

## Advertisements (Google Mobile Ads)

Free Tier users see ads through `react-native-google-mobile-ads` (AdMob). Plus members, including those
on an active trial, never see ads. Simulations, Minigames and active exercises are always ad-free
([ADR 0018](docs/adr/0018-google-mobile-ads-free-tier-and-simulation-isolation.md)).

### Where ads appear

- **Anchored banner** at the bottom of the World Map only.
- **Transition interstitial** when leaving a completed Daily Stage or Node Stage result screen, at most
  once every 5 minutes. The cooldown is saved on the device, so restarting the app does not reset it.

### Limitations

- **No real ads on web or in Expo Go.** The native module is missing there, so `getAdService()` falls back
  to `MockAdService` and the banner area stays empty. Use a development build (see
  [Build options](#build-options)) to see ads.
- **Development builds show Google's test ads only.** `getBannerUnitId()` and `getInterstitialUnitId()`
  return Google's test unit IDs whenever `__DEV__` is true, even if your own unit IDs are set.
- **The App IDs in `app.json` are Google's sample IDs.** Replace `androidAppId` and `iosAppId` in the
  `react-native-google-mobile-ads` plugin with your AdMob App IDs before a release, then rebuild.
- **Ads start on the World Map, not at launch.** For Free Tier users the map asks for consent (Google UMP,
  required in the EU/UK) and then starts the SDK (`prepareAds()`). If consent is refused or the consent
  step fails, non-personalized ads are served.
- **An empty banner is normal.** When offline, or when AdMob has no ad to fill, the banner collapses to zero
  height instead of leaving a blank box. New AdMob units can take a while to start filling.

### Environment variables

Set your AdMob unit IDs in `.env.local` (or CI build secrets). They are used only in release builds:

```bash
EXPO_PUBLIC_ADMOB_BANNER_ID=ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx
EXPO_PUBLIC_ADMOB_INTERSTITIAL_ID=ca-app-pub-xxxxxxxxxxxxxxxx/xxxxxxxxxx
```

### Usage Analytics

PostHog anonymous product analytics (EU region, ADR 0031). Identified solely by a random Install Id and never linked to accounts or Dogs:

```bash
EXPO_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
EXPO_PUBLIC_POSTHOG_KEY=
EXPO_PUBLIC_BUILD_PROFILE=
```

`EXPO_PUBLIC_BUILD_PROFILE` is set by each `eas.json` profile (`development`, `preview`, `closed-test`, `production`) and becomes the `runtime` property of every event (`dev_build`, `preview`, `closed_test`, `store`; Expo Go and web are detected at run time). Leave it empty locally.

When no key is set (or the key is empty `""`) or in unit tests, `getAnalytics()` automatically falls back to `MockAnalyticsService` and nothing is sent. The development profile in `eas.json` holds the PostHog dev project key (`phc_` keys are public client keys); for local `expo start`, put the same two lines in `.env.local`. Events are sent from native builds, Expo Go and web alike. Production key is gated on legal review.

### Setting up PostHog

1. **Create a project.** Sign up at <https://eu.posthog.com> and create a project in the **EU Cloud** region. The region must match the host below. A US project rejects events sent to the EU host. Use separate projects for development and production.
2. **Copy the project token.** It is under Project settings → Project token and starts with `phc_`. It is a public client key, safe to commit in `eas.json`.
3. **Local runs (web, Expo Go, `expo start`).** Put these in `.env.local` (git-ignored), then restart with `npx expo start -c`. Env vars are read at bundle time, so a plain reload does not pick up changes:

   ```bash
   EXPO_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
   EXPO_PUBLIC_POSTHOG_KEY=phc_your_dev_project_token
   ```

4. **EAS builds.** The `development`, `preview` and `closed-test` profiles in `eas.json` already carry the dev host and key, plus `EXPO_PUBLIC_BUILD_PROFILE`. The `production` profile has no key until legal review is done (tasks 9.1 to 9.4 in `openspec/changes/add-product-analytics`).
5. **Check it works.** The console prints `[analytics] using PostHog`, and `[PostHog] capture {...}` for each event in development. Events are batched, so they reach PostHog after 20 events, after 30 seconds, or when the app goes to the background. Look in **Activity → Live events**. With no key the console says `using MockAnalyticsService` and nothing is sent.

**Reading the data**

- Live events is a raw feed. Filter by `event` (for example `screen_viewed`), hide `$autocapture`, and add the columns `screen`, `previous_screen`, `session_number` and `runtime`.
- Filter `runtime` to `web`, `dev_build`, `preview` or `closed_test` (the Google Play closed-test testers) to separate your own test sessions from store users.
- Users are anonymous (`personProfiles: 'never'`), so the Persons and Active users views stay empty. Use a Trends insight with "Unique users" on `session_started` instead.
- Session replay runs only in `dev_build`, `preview` and `closed_test` native builds, with text inputs and images masked. It is off for store builds, web and Expo Go. Build the closed-test release with `eas build --profile closed-test --platform android`, upload it to the Play closed-testing track, and tell the testers they are recorded. Watch recordings under Session replay, filtered by `runtime = closed_test`. Expo Go cannot record because the replay module is native, and web would need `posthog-js` (not set up).
- Event names and properties are defined in `src/shell/analytics/contract.ts`. The privacy policy in `docs/privacy-policy.md` must stay in step with it, and a test enforces that.

**Funnel insights (task 9.3)**

Build these once per PostHog project, by hand in the UI. Save them to a dashboard, for example "First-session funnel".

1. **Onboarding funnel.**
   - Go to Product analytics → New insight → Funnels.
   - Add one step per entry of `FUNNEL_STEPS` (`src/shell/analytics/contract.ts`), in this order. Each step is the event `funnel_step_viewed` with the filter `step = <name>`:
     `welcome`, `language`, `dog`, `concern`, `taste_briefing`, `taste_stage`, `taste_payoff`, `setup_equipment`, `setup_weights`, `setup_about`, `setup_home`, `setup_questions`, `diagnostic`, `plan`, `method`, `first_primer`, `first_checkpoint`, `first_walk`, `first_debrief`, `register_prompt`, `account`, `paywall`, `map`.
   - Put a first step before them: the event `session_started` with the filters `first_session` = true and `upgraded_install` = false. Only `session_started` carries those two properties, so a global filter would drop the other steps. People who updated from an older app version skip onboarding and would otherwise skew the funnel.
   - Set "Aggregating by" to Unique users, and use a conversion window of 14 days or more. People often finish onboarding on a later day.
   - Only the first view of each step counts. Repeat views carry `repeat = true`, so add a filter `repeat` = false if the counts look inflated.
2. **Where people stop.** Create a Trends insight on `funnel_step_viewed`:
   - Use the Unique users math.
   - Break down by `step`.
   - Set the display to Table or Bar.
   - Use the filter `session_number` = 1 to limit it to first sessions.
   - Compared with the funnel, this shows the last step each install reached.
3. **Last screen per install.** Create a Paths insight with the event type Custom events, include only `screen_viewed`, and filter `session_number` = 1. Every event carries `session_number`, so this limits the view to first sessions. The end of each path shows where installs stopped. To see only the endings, use a Trends insight on `screen_viewed` with the "Unique users" math and the same filter, broken down by `screen`.

Before relying on a funnel, check it against real data: run through onboarding in a dev build or on web and confirm each step shows up in Live events, in order. Tasks 9.3 and 11.9 stay open until that is done.

## Adding a language

1. Copy `src/i18n/es.ts` to `src/i18n/<code>.ts` and translate the values (keys stay the same;
   the type is `Catalog`, so you may translate a subset — missing keys fall back to Spanish).
2. In `App.tsx`, set `CATALOG` to the new catalog. The shell owns the active language and sends the
   catalog to the bundle in the `start` message.
3. Check the HUD with strings about 40% longer than the Spanish ones: layout helpers in
   `src/hud/layout.ts` shrink text to fit, and `npm test` fails if user-visible text appears in code
   outside the catalog.

Never put text in images; the Marker button is an icon.

## Adding a Node

A Node is plain data (`NodeDef` in `src/shell/nodes/node.ts`): mode (`stage` or `minigame`), 3 to 5 Primer
cards, a Checkpoint question, the simulation config, exercises (one per metric: `tension`, `timing`, `poste`,
`attention`) and prerequisites. Add it to `NODES` in `src/shell/nodes/content.ts` with its text in the
catalog (`node.<slug>.title`, `card1`-`card4`, `question`, `optionRight`, `optionWrong1`, `optionWrong2`,
`exercise1`...), then list its id in a World in `src/shell/world.ts`. Its Stage is a scenario in
`src/shell/nodes/scenarios.ts`; `npm test` validates every one of them (geometry, theme, density) and walks it
to the end. The Debrief shows the exercise for the user's weakest metric and the one-tap Walk Diary. A Poste
scenario lists `poste-practice` as a prerequisite.

## Content Packs & Author Workflow

Educational content lives in plain Markdown and YAML under `content/<channel>/` (`beta` and `stable`), organized into self-contained item folders:

```
content/<channel>/
  pack.yaml                    # formatVersion, contentVersion, minAppVersion, languages, retired IDs
  worlds/<id>.yaml             # stretches, tier, unlocks
  worlds/<id>/<lang>.md        # world title and topics
  lessons/<id>/                # lesson.yaml, es.md, media/
  nodes/<id>/                  # node.yaml, es.md, media/
  missions/<id>/               # mission.yaml, es.md, media/
```

See [content/FORMAT.md](content/FORMAT.md) and [docs/content/pack-format.md](docs/content/pack-format.md) for full field references and authoring checklists.

### Workflows

#### 1. Local Authoring & Testing (Recommended for local dev)

When authoring lessons, worlds, nodes or missions locally:

1. **Edit content** in `content/beta/` (e.g. `content/beta/lessons/<id>/es.md`).
2. **Validate** your edits anytime:
   ```bash
   npm run content:validate -- --channel beta
   ```
3. **Promote to the bundled baseline**:
   ```bash
   npm run content:promote
   ```
   This command validates `beta`, syncs verified changes into `content/stable/`, and regenerates `src/shell/content/baseline.generated.ts`. It intentionally preserves `content/stable/pack.yaml`'s existing `contentVersion` as a staging safeguard. Metro immediately hot-reloads the changes into Expo Go or emulators—**no backend, credentials, or cloud setup required**.

#### 2. Remote Over-The-Air Publishing (Supabase)

To push content updates dynamically to installed apps over the air without code releases:

1. **Create the Supabase bucket**: Apply migration `supabase/migrations/20261106000000_content_bucket.sql` (creates the public `content` bucket with read access for all and write access restricted to service-role).
2. **Configure client URL**: In `.env.local` (and EAS build configuration), set:
   ```bash
   EXPO_PUBLIC_CONTENT_BASE="https://<project-ref>.supabase.co/storage/v1/object/public/content"
   ```
3. **Bump version in `pack.yaml`**: In `content/<channel>/pack.yaml`, increment `contentVersion` (positive integer). Git is the single source of truth for pack versions.
4. **Publish content**:
   ```bash
   SUPABASE_SERVICE_ROLE_KEY="..." EXPO_PUBLIC_SUPABASE_URL="https://<project-ref>.supabase.co" npm run content:publish -- --channel beta
   ```
   The publish command automatically validates, builds the pack, checks remote `latest.json`, verifies that `pack.yaml.contentVersion > remote.contentVersion`, and uploads hashed files, manifests, and pointer files.
5. **Switch in app**: In **Ajustes (Settings)**, tap the version number 7 times to reveal the content channel selector, then select **Beta**. The app downloads the pack into native storage, validates it, and hot-swaps to the Beta channel with the "Beta content" indicator. Switching back to Stable works offline.

**Content versions.** Apps compare version numbers, not file contents: an edit published under the same
`contentVersion` is ignored by devices that already have it. Always bump `contentVersion` in `content/<channel>/pack.yaml` before publishing. The publisher will fail fast if the version has not been incremented past remote `latest.json`. Settings shows the live version once the Content channel control is visible (e.g. "Beta · v4" or "Stable · v1"). On launch, if the app binary already bundles a baseline with matching or higher `contentVersion`, it resolves immediately as up-to-date with zero network downloads. When an update is detected, the app checks once per launch: a release build stages the new pack and applies it on the next launch; a development build applies it at once. A progress banner shows while files download.

### Authoring Commands

All commands accept `--channel beta|stable`:

```bash
# Validate pack schema, dangling references, required Spanish, and assets
npm run content:validate -- --channel beta
npm run content:validate -- --channel stable

# Build deterministic manifest and content-addressed hashed files into dist/content/<channel>/
npm run content:build -- --channel beta

# Watch channel for changes and rebuild automatically during development
npm run content:watch -- --channel beta

# Promote validated beta content to stable (syncs content/beta/ to content/stable/, preserves stable pack.yaml contentVersion, and regenerates bundled baseline)
npm run content:promote

# Publish channel to Supabase Storage (uploads hashed files, manifests, and latest.json)
npm run content:publish                                # defaults to beta
npm run content:publish -- --channel stable            # requires interactive confirmation
npm run content:publish -- --channel stable --yes      # non-interactive for CI
npm run content:publish -- --rollback <version>        # repoints latest.json to previous version
```

### Publishing & Service-Role Key Handling

Publishing uploads files into the public `content` bucket in Supabase Storage (`supabase/migrations/20261106000000_content_bucket.sql`). Upload permissions are restricted to the Supabase service role:

1. In your local shell environment (or CI secrets), export:
   ```bash
   export SUPABASE_URL="https://<project-ref>.supabase.co"
   export SUPABASE_SERVICE_ROLE_KEY="eyJhbGci..."
   ```
2. **SECURITY WARNING:** NEVER add `SUPABASE_SERVICE_ROLE_KEY` to client-facing `.env.local` with the `EXPO_PUBLIC_` prefix, and NEVER commit service-role keys to git. Service-role keys must only exist on trusted author machines and CI runners.
3. **Version drift protection:** `npm run content:publish` queries remote `latest.json` and rejects publishing if `pack.yaml`'s `contentVersion` is less than or equal to the remote channel version (unless `--rollback` is explicitly provided).
4. **Stable publication protection:** `npm run content:publish -- --channel stable` always prompts for explicit confirmation naming the version to prevent accidental production deployments, unless overridden with `--yes`.

## UI kit and feedback

Every shell screen draws from one token file, `src/shell/ui/tokens.json` (colour, radius, depth, spacing, type),
read by `theme.ts`, by `tailwind.config.js` and, through `scripts/gen-hud-tokens.mjs`, by the Phaser HUD
(`bundle/src/tokens.generated.ts`, regenerated by `npm run sim:build` and `sim:embed`). Use the components in
`src/shell/ui/components.tsx` (`GameButton`, `Panel`, `ProgressBar`, `Badge`, `Chip`, `StarRow`, `Choice`) and
the tokens; a test fails on a raw colour or font in a screen. Text keeps 4.5:1 contrast and every control a
44-point touch target; labels wrap and are never truncated.

Feedback (haptic and short UI sound) goes only through `src/shell/ui/feedback.ts` (`press`, `success`, `star`,
`unlock`). It is fire-and-forget, swallows every error, skips sounds while a Cue or Dog sound plays, and never
touches the simulation. Sounds and haptics are device-local settings (Settings screen, on by default). Motion
reads `useMotion()`, which follows the OS reduced-motion setting: under it everything is a fade or static, with
the same information. Rewards come from handling quality only (Stars, [ADR 0007](docs/adr/0007-stars-merge-by-max.md));
there are no hearts, no lost Stars and no lost-Streak messages.

`node scripts/gamefeel.mjs [url] [outDir] [width] [height]` walks the map, a Node, the Daily and Settings on web
with sounds and haptics off and reduced motion on, and checks for clipping (needs `npm run sim:dev` and `npm run web`).

## Credits

The UI sounds in `assets/ui/` are synthesized by `scripts/gen-ui-sounds.mjs` and need no credit. The display
font is **Lilita One** (SIL Open Font License 1.1, via `@expo-google-fonts/lilita-one`).

Art is by Kenney (<https://www.kenney.nl>), CC0: free to use in personal and commercial projects, credit
appreciated. The ground and road tiles are from **Isometric Roads**. The props come from the **Nature Kit**,
**Furniture Kit**, **Car Kit** and **City Kit (Roads, Suburban)**, and the Handler, the Dog and the Distractors from
**Mini Characters** and **Cube Pets**. The 3D models are rendered to isometric sprites with `scripts/kenney/`
(`render-sprites.mjs`, then `pack-sprites.py`) into one atlas, `bundle/assets/kenney/sprites.{png,json}`.
The license text ships at `bundle/assets/kenney/LICENSE.txt`.

## Playtest log (task 7.1)

Have yourself and 3–5 dog owners play the Stage unassisted on desktop, Android and iPhone. Record per
player whether they understood the Poste and the Marker without being told, whether they wanted to
play again, and which orientation (portrait or landscape) they preferred.

| Player | Device | Understood Poste unaided | Understood Marker unaided | Wanted to play again | Preferred orientation |
| --- | --- | --- | --- | --- | --- |
| _not yet played_ | | | | | |

# Agent Operating Rules (`AGENTS.md`)

This repository is structured for an AI-native engineering workflow. Every agent and contributor (human or AI, any vendor) operating in this repo MUST follow these rules.

## 1. Mandatory Pre-Change Context

Before proposing or implementing any change, you MUST read:

1. [`docs/feature-map.md`](docs/feature-map.md) — Canonical feature names, spec sections, and UI selectors/testIDs.
2. [`GLOSSARY.md`](GLOSSARY.md) — Canonical domain terms and explicitly banned synonyms.
3. [`docs/personas.md`](docs/personas.md) — Supported `@persona:` tags and user mental models.
4. [`docs/non-goals.md`](docs/non-goals.md) — Explicit product guardrails to prevent scope creep.
5. [`docs/security-boundaries.md`](docs/security-boundaries.md) — Data classification, secret isolation, and context boundaries.
6. The relevant living specification under [`openspec/specs/`](openspec/specs/).
7. Any relevant decision record under [`docs/adr/`](docs/adr/) (e.g. why the simulation is pure and seeded, local-first sync, and stage meters).

## 2. Commands

| Goal | Command |
| --- | --- |
| Install dependencies | `npm install` |
| Run all quality gates | `npm run check` (doc lint + typecheck + jest) |
| Doc governance linting | `npm run lint:docs` |
| Fast model-based invariant tests | `npm run test:model` (`fast-check`) |
| Headless verification CLI (agent eyes) | `npm run verify:cli -- status --snapshot` |
| Typecheck (shell & bundle) | `npm run typecheck` |
| Run full test suite | `npm test` |
| Run individual test | `npx jest src/shell/guardrails.test.ts` |
| Local simulation preview | `npm run sim:dev` |
| Validate content pack schemas | `npm run content:validate` |
| Full release preparation | `npm run release:prepare` |

## 3. Workflow & Definition of Done

1. **Explore → Propose:** For behavior or architecture changes, draft an OpenSpec change under `openspec/changes/<change-id>/` before writing code. Use upfront discovery (`grill-with-docs`) to lock down glossary terms, personas, and ADRs.
2. **Apply:** Implement in small, verifiable steps; run fast tests after each step.
3. **Done means all of the following are true:**
   - `npm run check` passes locally (`lint:docs`, `typecheck`, `test`).
   - Living specs in `openspec/specs/` describe the new behavior, and the change folder is archived.
   - The PR description follows [`.github/pull_request_template.md`](.github/pull_request_template.md), including verification evidence and the **AI Assistance** section.

## 4. 1:1 OpenSpec Governance

- Every folder under `openspec/specs/<feature>/spec.md` MUST correspond 1:1 to a top-level section in [`docs/feature-map.md`](docs/feature-map.md).
- **Update existing specs in place** instead of creating new top-level spec folders per ticket.
- Never add a new folder under `openspec/specs/` unless the corresponding top-level feature section has first been approved and added to `docs/feature-map.md`.
- All specs MUST use canonical terms from [`GLOSSARY.md`](GLOSSARY.md) and valid `@persona:` tags from [`docs/personas.md`](docs/personas.md).
- Run `npm run lint:docs` after any documentation or spec edit.

## 5. Guardrails & Verification Integrity

- **Ring 1 Pre-Tool Protection:** Edits to verification harnesses (`scripts/capture-portrait-evidence.mjs`, `scripts/content-validate.mjs`, `src/shell/guardrails.test.ts`, `tools/`) are blocked by `.agents/hooks/pre-tool-guard.sh` unless authorized with `ALLOW_VERIFY_EDIT=1`.
- Do NOT weaken a gate to get green: no skipping/deleting tests, loosening assertions, or disabling lint rules. If a gate seems wrong, explain why to the human.
- UI elements and interactions MUST remain aligned with selectors and testIDs documented in `docs/feature-map.md`.
- Never commit secrets. API keys and service tokens belong in local environment variables.

## 6. Simulation & Architecture Rules

- **Pure Seeded Simulation (`src/sim/`):** Pure TypeScript with zero DOM, zero React Native, and zero Phaser dependencies ([ADR 0002](docs/adr/0002-pure-seeded-simulation.md)). Never introduce `Math.random()`, `Date.now()`, or unseeded state into `src/sim/`.
- **Pure HUD Logic (`src/hud/`):** Isometric projections and virtual joystick detent calculations must stay isolated from the simulation physics loop.
- **Shell Orchestration (`src/shell/`):** Navigation, screen layouts, audio playback, haptics, and storage live in the Expo shell around the WebView stage container.

## 7. Code & Comment Hygiene

- **Ban unnecessary inline comments.** Do not write comments that restate what the code already expresses clearly. Only document non-obvious invariants, physics formulations, edge cases, or architectural rationale.
- Keep diffs minimal and formatted deterministically.

## 8. Installed Agent Skills & Path Overrides

- Reusable discovery and review skills live under `.agents/skills/`:
  - `.agents/skills/grill-with-docs/SKILL.md` (composes `grilling` and `domain-modeling`)
  - `.agents/skills/code-review/SKILL.md`
- **Repository Path Overrides:**
  - Write glossary terms to [`GLOSSARY.md`](GLOSSARY.md).
  - Write ADRs to `docs/adr/NNNN-<slug>.md` (4-digit numbering matching existing ADRs).
  - Write behavioral requirement deltas in place under [`openspec/specs/`](openspec/specs/) matching [`docs/feature-map.md`](docs/feature-map.md) 1:1.
  - For `/code-review`, treat `openspec/specs/` and `docs/feature-map.md` as the primary spec sources.

## 9. Agent Harness Configuration

- **Antigravity CLI (`agy`):** Reads `AGENTS.md` automatically at repository root. Pre-tool hook in `.agents/hooks/pre-tool-guard.sh` protects verification harnesses and checks 1:1 OpenSpec feature map anchoring.
- **Claude Code (`claude`):** Reads `AGENTS.md`. Exclude build artifacts via `.claudeignore`.
- **Cursor:** Configuration points agents to `AGENTS.md` and `docs/feature-map.md`. Ignore rules in `.cursorignore`.
- **Orca Orchestration Environment:** Use git worktrees (`git worktree add <path> <branch>`) for isolated parallel tasks.

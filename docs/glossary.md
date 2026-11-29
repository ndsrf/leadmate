# Canonical Glossary

All specifications in `openspec/specs/`, prompts, and user-facing documentation MUST use the canonical terms defined below.

## Canonical Terms

| Term | Category / Selector | Definition |
| --- | --- | --- |
| **Handler** | Avatar / Actor | The avatar the user controls, holding the leash. |
| **Dog** | Entity / Simulator | The virtual dog on the other end of the leash, with its own behavioral model. |
| **Distractor** | Simulator Prop | Something in the scene that raises the Dog's Arousal and can cause Fixation (skateboarder, other dogs, joggers). |
| **Stage** | Game Loop | One playthrough of a scenario, from start to its end condition. |
| **Shell** | React Native App | The React Native container around the Stage view: screens, navigation, audio, storage, and accounts. |
| **Stage view** | WebView Container | The live container in which the simulation bundle runs a Stage. Exists only around a Node flow containing a Stage. |
| **Drive** | Dog State | What the Dog wants at a given moment: Goal, Scent, Chase, or Wander. |
| **Scent Spot** | Scenario Prop | A spot in the scene that pulls the Dog's nose without raising Arousal (e.g. lamp post, bush). |
| **Pathway** | Spatial Layout | The ordered sequence of waypoints defining the walkable corridor of a Stage. |
| **Boundary** | Physics Obstacle | Solid obstacle segment (apartment wall, facade) blocking movement, occluding sight, and anchoring leash wraps. |
| **Obstacle** | Physics Prop | Prop with a footprint (bench, tree, post) blocking movement and wrapping leash without blocking sight. |
| **Tension Ratio** | Leash Physics | Distance between Handler and Dog divided by maximum (or effective) leash length. |
| **Slack** | Leash State | Tension Ratio below 0.85; leash hangs in a relaxed curve. |
| **Poste** | Mechanic | Holding the leash rigid against a fixed anchor or stance so the Dog cannot pull further. |
| **Effective Leash Length** | Leash Physics | Actual length of leash active between Handler and Dog when gathered. |
| **Leash Gathering** | Handling Mechanic | Shortening the working leash in controlled increments. |
| **Marker** | UI / Mechanic | The primary action button pressed to mark the moment the Dog disengages from a Distractor. |
| **Mark** | Event | The timestamped action of activating the Marker. |
| **Marker timing grade** | Debrief Metric | Quantitative classification of Marker timing: Perfect, Good, Early, Late. |
| **Late Marker press** | Debrief Metric | Marker pressed after the Dog has returned to Calm or fixated again. |
| **Telegraph Ring** | HUD Visual | Animated concentric ring indicating approaching optimal Marker timing window. |
| **Timing Assist** | Setting / Feature | Visual cue assist assisting Handlers with marker timing windows. |
| **Cue** | Vocal / Audio | A spoken word or audio cue taught to the Dog ("Look At Me", "Leave It"). |
| **Check-in** | Dog Behavior | The Dog voluntarily turning its gaze away from a distraction back to the Handler. |
| **Handler Shielding** | Handling Stance | Handler positioning their body between Dog and Distractor to break visual line of sight. |
| **Node** | Campaign Loop | A four-step learning unit: Theory Primer $\to$ Checkpoint $\to$ Interactive Simulation $\to$ Debrief. |
| **Encounter** | Scenario Slice | A focused sub-segment of a walk testing a specific distraction interaction. |
| **Encounter Series** | Scenario | A sequence of linked Encounters comprising a complete walk. |
| **Aim** | Learning Goal | The primary pedagogical objective of a Stage or Lesson. |
| **Paw** | Reward / Rating | 1 to 3 Paw rating awarded upon Stage debrief based on handling quality. |
| **Close Exercise Stage** | Minigame / Stage | Modular close-up exercise stage focusing on tight leash handling and hand drills. |
| **Arousal** | Dog State Machine | Internal numeric arousal state of the Dog dictating reaction tiers (Calm, Alert, Reactive). |
| **Learning Attributes** | Persistent State | Long-term persistent stats of the Dog updated strictly through simulation debriefs. |
| **Rusty Dog** | Retention Mechanic | Penalty applied when absent for days, cleared by warm-up daily walk. |
| **Trigger Profile** | Dog Calibration | Specific sensitivities of the Dog toward particular distractor categories. |
| **Sintonía** | Harmony Metric | Cumulative duration during a Stage where leash is in Slack and Dog is attentive. |
| **Daily Stage** | "El Paseo del Día" | Seeded daily challenge walk resetting every 24 hours. |
| **Content Pack** | OTA Asset Bundle | Modular content pack delivering lessons, scenes, and audio over the air. |

## Banned Synonyms

The deterministic linter (`scripts/lint-docs.mjs`) parses this table and fails CI if any banned synonym appears in `openspec/specs/`.

| Banned Synonym | Use Canonical Term Instead |
| --- | --- |
| `Stimulus` | `Distractor` |
| `App layer` | `Shell` |
| `UI layer` | `Shell` |
| `Motivation` | `Drive` |
| `sniff point` | `Scent Spot` |
| `Wall collision` | `Boundary` |
| `invisible wall` | `Boundary` |
| `Collider` | `Obstacle` |
| `solid prop` | `Obstacle` |
| `Working length` | `Effective Leash Length` |
| `gathered length` | `Effective Leash Length` |
| `Reeling` | `Leash Gathering` |
| `pulling in` | `Leash Gathering` |
| `treat button` | `Marker` |
| `clicker` | `Marker` |
| `Accuracy rating` | `Marker timing grade` |
| `timing score` | `Marker timing grade` |
| `Late mark` | `Late Marker press` |
| `Timing circle` | `Telegraph Ring` |
| `target ring` | `Telegraph Ring` |
| `beat ring` | `Telegraph Ring` |
| `assist mode` | `Timing Assist` |
| `easy mode` | `Timing Assist` |
| `look-back` | `Check-in` |
| `Body block` | `Handler Shielding` |
| `physical shield` | `Handler Shielding` |
| `Mini-stage` | `Encounter` |
| `Encounter chain` | `Encounter Series` |
| `bite training` | `Close Exercise Stage` |
| `bite exercise` | `Close Exercise Stage` |
| `chatbot` | `LeadMate Simulator` |
| `AI assistant` | `LeadMate Simulator` |
| `factory reset` | `Reset Progress` |
| `lesson pack` | `Content Pack` |
| `release track` | `Channel` |
| `embedded pack` | `Baseline` |
| `default pack` | `Baseline` |

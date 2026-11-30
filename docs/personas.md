# Personas

Every specification in `openspec/specs/` MUST reference valid `@persona:` tags defined here. `scripts/lint-docs.mjs` enforces that no undefined persona tags appear in specs.

## `@persona:reactive-dog-handler`

- **Context:** Handlers living with reactive or trigger-sensitive dogs. Walks on the street often involve sudden lunging, barking, leash pulling, and fear or frustration.
- **Primary Workflow:** Practises in the simulator to build calm, subconscious leash-handling reflexes—learning to read canine posture shifts, avoid reactive thresholds, maintain leash Slack, and mark disengagements before arousal spikes.
- **Simulator Needs:** High-fidelity distraction schedules (skaters, other dogs, cyclists), accurate visual shielding, and actionable debrief analytics highlighting peak arousal and latency.
- **Communication Expectations:** Clear, empathetic coaching; zero judgment; objective feedback on handling mechanics without technical jargon.

## `@persona:first-time-owner`

- **Context:** New dog owners unfamiliar with leash mechanics, canine arousal states, or timing principles.
- **Primary Workflow:** Follows the structured campaign nodes: Theory Primer $\to$ Checkpoint $\to$ Interactive Simulation $\to$ Debrief. Learns foundational cues ("Look At Me", "Leave It"), collar and harness mechanics, and the importance of daily walk consistency.
- **Simulator Needs:** Gentle progression, clear visual telegraph rings for timing assistance, immediate feedback on slack, and safe no-fail practice drills.
- **Communication Expectations:** Accessible, positive reinforcement explanations; step-by-step guidance; reassuring feedback when the dog fixates.

## `@persona:experienced-trainer`

- **Context:** Professional trainers, behavior consultants, and experienced handlers seeking precision practice and standardized metrics.
- **Primary Workflow:** Uses "El Paseo del Día" (Daily Stage) and World 4+ stages to hone split-second Marker timing, test boundary-wrapping physics, and track personal Sintonía duration and handling-score metrics.
- **Simulator Needs:** Deterministic, seeded physics; full telemetry on latency; customizable leash lengths and equipment profiles; pure reproducible simulation runs.
- **Communication Expectations:** Rigorous canine behavioral science terminology; precise latency and tension ratios; detailed data breakdowns.

## `@persona:puppy-raiser`

- **Context:** Handlers raising young puppies during critical socialization windows.
- **Primary Workflow:** Focuses on the Puppy Track, short exploratory stages, scent-following, positive marker conditioning, and bite inhibition exercises.
- **Simulator Needs:** Low-arousal scent spots, varied ground covers, short stage durations matching puppy attention spans, and encouraging celebration feedback.
- **Communication Expectations:** Engaging, foundation-focused guidance emphasizing curiosity, exploration, and positive association over rigid obedience.

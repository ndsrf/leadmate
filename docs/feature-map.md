# Feature Map

This document is the single source of truth mapping all LeadMate simulator and shell features 1:1 to:

1. Their canonical living specification under `openspec/specs/<feature>/spec.md`.
2. Their primary personas defined in `docs/personas.md`.
3. Their canonical UI testIDs, simulation events, or CLI actions.

---

## `account-sync` — Account Sync

**Spec:** [`openspec/specs/account-sync/spec.md`](../openspec/specs/account-sync/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines accounts and the local-first replication of the user's profile data to Supabase. Local storage stays the source of truth ([ADR 0006](../../../docs/adr/0006-local-first-sync.md)).

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `account-sync:view` | `testId="account-sync-container"` |
| Interaction Control | `account-sync:action` | `testId="account-sync-action-btn"` |
| State Telemetry | `account-sync:event` | `testId="account-sync-status-indicator"` |

---

## `activity-diary` — Activity Diary

**Spec:** [`openspec/specs/activity-diary/spec.md`](../openspec/specs/activity-diary/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Keeps a dated record of what the user did with their Dog and lets them browse it day by day, as a month calendar or as a list of the days with activity.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `activity-diary:view` | `testId="activity-diary-container"` |
| Interaction Control | `activity-diary:action` | `testId="activity-diary-action-btn"` |
| State Telemetry | `activity-diary:event` | `testId="activity-diary-status-indicator"` |

---

## `alone-check` — Alone Check

**Spec:** [`openspec/specs/alone-check/spec.md`](../openspec/specs/alone-check/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Asks the owner once, inside the app, how the Dog copes with being left alone, and turns the answer into a Concern level so the course on solitude and safe spaces is offered only to those who need it. Answering is never counted as progress.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `alone-check:view` | `testId="alone-check-container"` |
| Interaction Control | `alone-check:action` | `testId="alone-check-action-btn"` |
| State Telemetry | `alone-check:event` | `testId="alone-check-status-indicator"` |

---

## `app-shell` — App Shell

**Spec:** [`openspec/specs/app-shell/spec.md`](../openspec/specs/app-shell/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines how the app starts and moves between screens: the branded Splash, routing by onboarding state, the World Map as the main screen, and one place that decides which screen shows.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `app-shell:view` | `testId="app-shell-container"` |
| Interaction Control | `app-shell:action` | `testId="app-shell-action-btn"` |
| State Telemetry | `app-shell:event` | `testId="app-shell-status-indicator"` |

---

## `barkdoku-puzzle` — Barkdoku Puzzle

**Spec:** [`openspec/specs/barkdoku-puzzle/spec.md`](../openspec/specs/barkdoku-puzzle/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Provides a spatial deduction puzzle game (Barkdoku) that models canine territory, personal space, and line-of-sight reactivity management on an N x N partitioned grid.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `barkdoku-puzzle:view` | `testId="barkdoku-puzzle-container"` |
| Interaction Control | `barkdoku-puzzle:action` | `testId="barkdoku-puzzle-action-btn"` |
| State Telemetry | `barkdoku-puzzle:event` | `testId="barkdoku-puzzle-status-indicator"` |

---

## `billing-revenuecat` — Billing Revenuecat

**Spec:** [`openspec/specs/billing-revenuecat/spec.md`](../openspec/specs/billing-revenuecat/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Provides native in-app subscription billing via RevenueCat, synchronizing store purchases and active Plus entitlements with Supabase user accounts while maintaining offline continuity.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `billing-revenuecat:view` | `testId="billing-revenuecat-container"` |
| Interaction Control | `billing-revenuecat:action` | `testId="billing-revenuecat-action-btn"` |
| State Telemetry | `billing-revenuecat:event` | `testId="billing-revenuecat-status-indicator"` |

---

## `cafe-world` — Cafe World

**Spec:** [`openspec/specs/cafe-world/spec.md`](../openspec/specs/cafe-world/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines World 7, "Terrazas y cafeterías". Its four Stretches teach a Handler to sit at a café terrace with the Dog: prepare the visit, settle the Dog at the table, handle waiters and passers-by, and leave in time. It also sets the method rules, languages and art those Stretches follow.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `cafe-world:view` | `testId="cafe-world-container"` |
| Interaction Control | `cafe-world:action` | `testId="cafe-world-action-btn"` |
| State Telemetry | `cafe-world:event` | `testId="cafe-world-status-indicator"` |

---

## `canine-minigames` — Canine Minigames

**Spec:** [`openspec/specs/canine-minigames/spec.md`](../openspec/specs/canine-minigames/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Provides rich, canine-centric graphical interfaces and behavioral posture representations for static minigames, connecting user timing directly to visible dog body language and environmental context.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `canine-minigames:view` | `testId="canine-minigames-container"` |
| Interaction Control | `canine-minigames:action` | `testId="canine-minigames-action-btn"` |
| State Telemetry | `canine-minigames:event` | `testId="canine-minigames-status-indicator"` |

---

## `canine-posture` — Canine Posture

**Spec:** [`openspec/specs/canine-posture/spec.md`](../openspec/specs/canine-posture/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Lets the user read the Dog's body language during a walking Stage (where it looks, what its head, ears and tail do, whether it sniffs, plants or marks) on the walking Dog and on the Dog portrait in the HUD, so the user learns to read a real dog.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `canine-posture:view` | `testId="canine-posture-container"` |
| Interaction Control | `canine-posture:action` | `testId="canine-posture-action-btn"` |
| State Telemetry | `canine-posture:event` | `testId="canine-posture-status-indicator"` |

---

## `close-leash-exercises` — Close Leash Exercises

**Spec:** [`openspec/specs/close-leash-exercises/spec.md`](../openspec/specs/close-leash-exercises/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Provides a close-up 2D isometric simulation view with high-detail canine and handler graphics, fine-grained leash management mechanics (gathering, tension anchoring, slack release), handler shielding positioning, and narrow-passage approaching distractor encounters.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `close-leash-exercises:view` | `testId="close-leash-exercises-container"` |
| Interaction Control | `close-leash-exercises:action` | `testId="close-leash-exercises-action-btn"` |
| State Telemetry | `close-leash-exercises:event` | `testId="close-leash-exercises-status-indicator"` |

---

## `content-packs` — Content Packs

**Spec:** [`openspec/specs/content-packs/spec.md`](../openspec/specs/content-packs/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines the Content Pack, a plain-file description of the app's Worlds, Lessons, Nodes, Missions, text in every language and media, organised in beta and stable channels, that authors and AI agents can create, reorder, validate, promote and publish without touching application code.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `content-packs:view` | `testId="content-packs-container"` |
| Interaction Control | `content-packs:action` | `testId="content-packs-action-btn"` |
| State Telemetry | `content-packs:event` | `testId="content-packs-status-indicator"` |

---

## `content-updates` — Content Updates

**Spec:** [`openspec/specs/content-updates/spec.md`](../openspec/specs/content-updates/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines how the app discovers, downloads, verifies and activates the newest published Content Pack of the user's chosen channel, stays fully usable offline from a bundled baseline, and lets testers switch between stable and beta content.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `content-updates:view` | `testId="content-updates-container"` |
| Interaction Control | `content-updates:action` | `testId="content-updates-action-btn"` |
| State Telemetry | `content-updates:event` | `testId="content-updates-status-indicator"` |

---

## `daily-walk` — Daily Walk

**Spec:** [`openspec/specs/daily-walk/spec.md`](../openspec/specs/daily-walk/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Provides a short, fresh daily Stage ("El Paseo del Día") that acts as a cognitive warm-up, protects the streak, and establishes standardized scoring for future leaderboards without advancing campaign nodes or altering the Dog's persistent Learning Attributes.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `daily-walk:view` | `testId="daily-walk-container"` |
| Interaction Control | `daily-walk:action` | `testId="daily-walk-action-btn"` |
| State Telemetry | `daily-walk:event` | `testId="daily-walk-status-indicator"` |

---

## `dog-basics-world` — Dog Basics World

**Spec:** [`openspec/specs/dog-basics-world/spec.md`](../openspec/specs/dog-basics-world/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Teaches new owners the basics of living with a dog as a dog: their dog's quirks have names, no humanising, home is for resting, and calm comes before learning. These basics come before any outdoor leash work, in the first World of the trail.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-basics-world:view` | `testId="dog-basics-world-container"` |
| Interaction Control | `dog-basics-world:action` | `testId="dog-basics-world-action-btn"` |
| State Telemetry | `dog-basics-world:event` | `testId="dog-basics-world-status-indicator"` |

---

## `dog-breed` — Dog Breed

**Spec:** [`openspec/specs/dog-breed/spec.md`](../openspec/specs/dog-breed/spec.md)  
**Primary Persona:** @persona:puppy-raiser

> Defines the fixed catalog of Dog breeds, their size, weight and coat attributes, how the chosen breed is stored on the Dog, and how it is drawn in the shell. Breed is cosmetic and a weight hint only.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-breed:view` | `testId="dog-breed-container"` |
| Interaction Control | `dog-breed:action` | `testId="dog-breed-action-btn"` |
| State Telemetry | `dog-breed:event` | `testId="dog-breed-status-indicator"` |

---

## `dog-concerns-plan` — Dog Concerns Plan

**Spec:** [`openspec/specs/dog-concerns-plan/spec.md`](../openspec/specs/dog-concerns-plan/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> TBD - created by archiving change personalize-onboarding-plan. Update Purpose after archive.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-concerns-plan:view` | `testId="dog-concerns-plan-container"` |
| Interaction Control | `dog-concerns-plan:action` | `testId="dog-concerns-plan-action-btn"` |
| State Telemetry | `dog-concerns-plan:event` | `testId="dog-concerns-plan-status-indicator"` |

---

## `dog-drives` — Dog Drives

**Spec:** [`openspec/specs/dog-drives/spec.md`](../openspec/specs/dog-drives/spec.md)  
**Primary Persona:** @persona:puppy-raiser

> Defines how the Dog decides where to go, through replaceable Drives, so different scenarios can make it behave differently while staying repeatable.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-drives:view` | `testId="dog-drives-container"` |
| Interaction Control | `dog-drives:action` | `testId="dog-drives-action-btn"` |
| State Telemetry | `dog-drives:event` | `testId="dog-drives-status-indicator"` |

---

## `dog-games` — Dog Games

**Spec:** [`openspec/specs/dog-games/spec.md`](../openspec/specs/dog-games/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Lets owners find and follow real-world games to play with their own dog, delivered as Content so new games arrive without an app release, with one free sample game and the rest of each game gated behind Plus.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-games:view` | `testId="dog-games-container"` |
| Interaction Control | `dog-games:action` | `testId="dog-games-action-btn"` |
| State Telemetry | `dog-games:event` | `testId="dog-games-status-indicator"` |

---

## `dog-learning-model` — Dog Learning Model

**Spec:** [`openspec/specs/dog-learning-model/spec.md`](../openspec/specs/dog-learning-model/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines how the Dog's Arousal works during a Stage and how its Learning Attributes persist and evolve from the user's handling, without punishing absence.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-learning-model:view` | `testId="dog-learning-model-container"` |
| Interaction Control | `dog-learning-model:action` | `testId="dog-learning-model-action-btn"` |
| State Telemetry | `dog-learning-model:event` | `testId="dog-learning-model-status-indicator"` |

---

## `dog-reactivity` — Dog Reactivity

**Spec:** [`openspec/specs/dog-reactivity/spec.md`](../openspec/specs/dog-reactivity/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Expresses the Dog's Arousal visibly and audibly across distinct Reaction Tiers, so approaching Distractors elicit readable physical escalation and audible vocalizations, allowing the Handler to recognize early warning signs before the Dog reaches full reactivity.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-reactivity:view` | `testId="dog-reactivity-container"` |
| Interaction Control | `dog-reactivity:action` | `testId="dog-reactivity-action-btn"` |
| State Telemetry | `dog-reactivity:event` | `testId="dog-reactivity-status-indicator"` |

---

## `dog-trigger-profile` — Dog Trigger Profile

**Spec:** [`openspec/specs/dog-trigger-profile/spec.md`](../openspec/specs/dog-trigger-profile/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines the Dog's Trigger Profile, which makes the virtual Dog resemble the owner's real dog by setting how strongly it reacts to each kind of Distractor.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `dog-trigger-profile:view` | `testId="dog-trigger-profile-container"` |
| Interaction Control | `dog-trigger-profile:action` | `testId="dog-trigger-profile-action-btn"` |
| State Telemetry | `dog-trigger-profile:event` | `testId="dog-trigger-profile-status-indicator"` |

---

## `equipment-physics` — Equipment Physics

**Spec:** [`openspec/specs/equipment-physics/spec.md`](../openspec/specs/equipment-physics/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines how the Dog's Equipment changes the simulation through benefits and costs, so users learn that equipment is a trade-off to choose for their goal, not a right answer.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `equipment-physics:view` | `testId="equipment-physics-container"` |
| Interaction Control | `equipment-physics:action` | `testId="equipment-physics-action-btn"` |
| State Telemetry | `equipment-physics:event` | `testId="equipment-physics-status-indicator"` |

---

## `first-run-coaching` — First Run Coaching

**Spec:** [`openspec/specs/first-run-coaching/spec.md`](../openspec/specs/first-run-coaching/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Gives a new user drawn, non-blocking help (Coach marks and a Hint) on the Stage itself: where the controls are and a warning when another dog approaches, each shown once so experienced users are never nagged.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `first-run-coaching:view` | `testId="first-run-coaching-container"` |
| Interaction Control | `first-run-coaching:action` | `testId="first-run-coaching-action-btn"` |
| State Telemetry | `first-run-coaching:event` | `testId="first-run-coaching-status-indicator"` |

---

## `game-ui-theme` — Game Ui Theme

**Spec:** [`openspec/specs/game-ui-theme/spec.md`](../openspec/specs/game-ui-theme/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Gives the shell screens and the Stage HUD one shared visual identity and a small set of game-style components, so every screen reads as part of the same game and stays usable and legible.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `game-ui-theme:view` | `testId="game-ui-theme-container"` |
| Interaction Control | `game-ui-theme:action` | `testId="game-ui-theme-action-btn"` |
| State Telemetry | `game-ui-theme:event` | `testId="game-ui-theme-status-indicator"` |

---

## `go-sniff` — Go Sniff

**Spec:** [`openspec/specs/go-sniff/spec.md`](../openspec/specs/go-sniff/spec.md)  
**Primary Persona:** @persona:puppy-raiser

> Provides a functional decompression reward ("Go Sniff") from World 2 onward that lets the Handler relieve the Dog's accumulated Arousal after navigating high-tension encounters.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `go-sniff:view` | `testId="go-sniff-container"` |
| Interaction Control | `go-sniff:action` | `testId="go-sniff-action-btn"` |
| State Telemetry | `go-sniff:event` | `testId="go-sniff-status-indicator"` |

---

## `ground-cover` — Ground Cover

**Spec:** [`openspec/specs/ground-cover/spec.md`](../openspec/specs/ground-cover/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines the flat, cosmetic floor of a Stage: per-theme surfaces laid in patches along the Pathway, small flat decorations, and how the ground is drawn cheaply.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `ground-cover:view` | `testId="ground-cover-container"` |
| Interaction Control | `ground-cover:action` | `testId="ground-cover-action-btn"` |
| State Telemetry | `ground-cover:event` | `testId="ground-cover-status-indicator"` |

---

## `home-behaviour-training` — Home Behaviour Training

**Spec:** [`openspec/specs/home-behaviour-training/spec.md`](../openspec/specs/home-behaviour-training/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines the training content for the five Home Behaviours (biting the owner, biting other people, barking at home, destroying things, eating non-food things): their Lessons, exercises and Missions, where they sit on the World Map, and the safety notes that lead the biting and eating content.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `home-behaviour-training:view` | `testId="home-behaviour-training-container"` |
| Interaction Control | `home-behaviour-training:action` | `testId="home-behaviour-training-action-btn"` |
| State Telemetry | `home-behaviour-training:event` | `testId="home-behaviour-training-status-indicator"` |

---

## `image-duel-checkpoint` — Image Duel Checkpoint

**Spec:** [`openspec/specs/image-duel-checkpoint/spec.md`](../openspec/specs/image-duel-checkpoint/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Adds a Checkpoint question kind where the user chooses the better of two stacked images, to make the quiz more engaging and to teach by showing good and poor handling rather than describing it.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `image-duel-checkpoint:view` | `testId="image-duel-checkpoint-container"` |
| Interaction Control | `image-duel-checkpoint:action` | `testId="image-duel-checkpoint-action-btn"` |
| State Telemetry | `image-duel-checkpoint:event` | `testId="image-duel-checkpoint-status-indicator"` |

---

## `in-app-adverts` — In App Adverts

**Spec:** [`openspec/specs/in-app-adverts/spec.md`](../openspec/specs/in-app-adverts/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Enables non-intrusive mobile advertisement delivery for users on the free tier to generate revenue, while strictly protecting training focus and respecting user privacy.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `in-app-adverts:view` | `testId="in-app-adverts-container"` |
| Interaction Control | `in-app-adverts:action` | `testId="in-app-adverts-action-btn"` |
| State Telemetry | `in-app-adverts:event` | `testId="in-app-adverts-status-indicator"` |

---

## `leash-physics` — Leash Physics

**Spec:** [`openspec/specs/leash-physics/spec.md`](../openspec/specs/leash-physics/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines how the leash behaves and is shown in the simulation, including tension measurement, visual states, Handler movement control, and the Poste technique.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `leash-physics:view` | `testId="leash-physics-container"` |
| Interaction Control | `leash-physics:action` | `testId="leash-physics-action-btn"` |
| State Telemetry | `leash-physics:event` | `testId="leash-physics-status-indicator"` |

---

## `lesson-animations` — Lesson Animations

**Spec:** [`openspec/specs/lesson-animations/spec.md`](../openspec/specs/lesson-animations/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Gives theory Lessons short animations of our own, in the style of the Lesson illustrations, hosted outside the app bundle and fetched only when the user plays them, together with the prompt book used to produce them.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `lesson-animations:view` | `testId="lesson-animations-container"` |
| Interaction Control | `lesson-animations:action` | `testId="lesson-animations-action-btn"` |
| State Telemetry | `lesson-animations:event` | `testId="lesson-animations-status-indicator"` |

---

## `lesson-illustrations` — Lesson Illustrations

**Spec:** [`openspec/specs/lesson-illustrations/spec.md`](../openspec/specs/lesson-illustrations/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines how the illustrations of Lessons and Primer cards are produced, bundled and checked, so every picture is on-style, available offline and teaches something specific rather than decorating.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `lesson-illustrations:view` | `testId="lesson-illustrations-container"` |
| Interaction Control | `lesson-illustrations:action` | `testId="lesson-illustrations-action-btn"` |
| State Telemetry | `lesson-illustrations:event` | `testId="lesson-illustrations-status-indicator"` |

---

## `localization` — Localization

**Spec:** [`openspec/specs/localization/spec.md`](../openspec/specs/localization/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Ensures all user-visible text can be provided in any language by adding a text catalog, so new languages cost little effort later.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `localization:view` | `testId="localization-container"` |
| Interaction Control | `localization:action` | `testId="localization-action-btn"` |
| State Telemetry | `localization:event` | `testId="localization-status-indicator"` |

---

## `mission-day-skip` — Mission Day Skip

**Spec:** [`openspec/specs/mission-day-skip/spec.md`](../openspec/specs/mission-day-skip/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Lets LeadMate Plus members skip the day-long wait of a Mission and keep progressing, while making sure every skipped Mission is still checked in on a real walk before its World is completed.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `mission-day-skip:view` | `testId="mission-day-skip-container"` |
| Interaction Control | `mission-day-skip:action` | `testId="mission-day-skip-action-btn"` |
| State Telemetry | `mission-day-skip:event` | `testId="mission-day-skip-status-indicator"` |

---

## `onboarding-funnel` — Onboarding Funnel

**Spec:** [`openspec/specs/onboarding-funnel/spec.md`](../openspec/specs/onboarding-funnel/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines the first-run experience: a welcome, a taste of the problem on the real simulation, then a short Diagnostic and a personalized Walk Plan, and only after the first Stage a registration prompt and the soft paywall.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `onboarding-funnel:view` | `testId="onboarding-funnel-container"` |
| Interaction Control | `onboarding-funnel:action` | `testId="onboarding-funnel-action-btn"` |
| State Telemetry | `onboarding-funnel:event` | `testId="onboarding-funnel-status-indicator"` |

---

## `plus-membership` — Plus Membership

**Spec:** [`openspec/specs/plus-membership/spec.md`](../openspec/specs/plus-membership/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Decides whether the user currently has LeadMate Plus, so features reserved for Plus can ask one place and the paywall can grant it.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `plus-membership:view` | `testId="plus-membership-container"` |
| Interaction Control | `plus-membership:action` | `testId="plus-membership-action-btn"` |
| State Telemetry | `plus-membership:event` | `testId="plus-membership-status-indicator"` |

---

## `power-efficiency` — Power Efficiency

**Spec:** [`openspec/specs/power-efficiency/spec.md`](../openspec/specs/power-efficiency/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Keeps the app's CPU, GPU and battery use low so that a play session does not heat the phone or drain the battery, and so that nothing runs when the user is not looking at the game.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `power-efficiency:view` | `testId="power-efficiency-container"` |
| Interaction Control | `power-efficiency:action` | `testId="power-efficiency-action-btn"` |
| State Telemetry | `power-efficiency:event` | `testId="power-efficiency-status-indicator"` |

---

## `progress-reset` — Progress Reset

**Spec:** [`openspec/specs/progress-reset/spec.md`](../openspec/specs/progress-reset/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines Reset Progress: a confirmed return of this device's Dog to its first-run state, offered only while signed out. It ends any Pairing but never changes the account's Dog.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `progress-reset:view` | `testId="progress-reset-container"` |
| Interaction Control | `progress-reset:action` | `testId="progress-reset-action-btn"` |
| State Telemetry | `progress-reset:event` | `testId="progress-reset-status-indicator"` |

---

## `puppy-track` — Puppy Track

**Spec:** [`openspec/specs/puppy-track/spec.md`](../openspec/specs/puppy-track/spec.md)  
**Primary Persona:** @persona:puppy-raiser

> Provides puppy-specific learning modules addressing the critical developmental window under six months of age, focusing on bite inhibition, graduated domestic sound habituation, and calm veterinary handling.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `puppy-track:view` | `testId="puppy-track-container"` |
| Interaction Control | `puppy-track:action` | `testId="puppy-track-action-btn"` |
| State Telemetry | `puppy-track:event` | `testId="puppy-track-status-indicator"` |

---

## `real-world-missions` — Real World Missions

**Spec:** [`openspec/specs/real-world-missions/spec.md`](../openspec/specs/real-world-missions/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Turns simulator training into real walks. Each Stretch of a World ends in a Mission that sets one concrete real-world target. The user checks it in on a later day, and the Mission helps them correct what went wrong before the trail moves on.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `real-world-missions:view` | `testId="real-world-missions-container"` |
| Interaction Control | `real-world-missions:action` | `testId="real-world-missions-action-btn"` |
| State Telemetry | `real-world-missions:event` | `testId="real-world-missions-status-indicator"` |

---

## `recall-world` — Recall World

**Spec:** [`openspec/specs/recall-world/spec.md`](../openspec/specs/recall-world/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines World 6, "The Park and Recall": its Stretches on sniffing walks ("Let them sniff", "Unpredictable walks", "Sniffing on your terms"), which build the Dog's choice to stay with the Handler while the park competes for its nose, before recall; how their Stages are scored by Stage Meters and replayed in the Debrief; and the World 3 hint that points to the World.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `recall-world:view` | `testId="recall-world-container"` |
| Interaction Control | `recall-world:action` | `testId="recall-world-action-btn"` |
| State Telemetry | `recall-world:event` | `testId="recall-world-status-indicator"` |

---

## `remote-media-content` — Remote Media Content

**Spec:** [`openspec/specs/remote-media-content/spec.md`](../openspec/specs/remote-media-content/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Enables nodes to reference external hosted media such as images, instructional videos, and web-hosted tutorials, providing an in-app slide-over browser and resilient canine-themed placeholders when offline, missing, or pending.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `remote-media-content:view` | `testId="remote-media-content-container"` |
| Interaction Control | `remote-media-content:action` | `testId="remote-media-content-action-btn"` |
| State Telemetry | `remote-media-content:event` | `testId="remote-media-content-status-indicator"` |

---

## `reward-celebration` — Reward Celebration

**Spec:** [`openspec/specs/reward-celebration/spec.md`](../openspec/specs/reward-celebration/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Rewards good handling with stars and short celebrations at the moments that matter, while keeping rewards tied to handling quality and never to time spent, taps or fear of loss.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `reward-celebration:view` | `testId="reward-celebration-container"` |
| Interaction Control | `reward-celebration:action` | `testId="reward-celebration-action-btn"` |
| State Telemetry | `reward-celebration:event` | `testId="reward-celebration-status-indicator"` |

---

## `reward-timing` — Reward Timing

**Spec:** [`openspec/specs/reward-timing/spec.md`](../openspec/specs/reward-timing/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines how a Fixation ends, the Reward Window that opens afterwards, and how the Marker is recorded.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `reward-timing:view` | `testId="reward-timing-container"` |
| Interaction Control | `reward-timing:action` | `testId="reward-timing-action-btn"` |
| State Telemetry | `reward-timing:event` | `testId="reward-timing-status-indicator"` |

---

## `scent-drive` — Scent Drive

**Spec:** [`openspec/specs/scent-drive/spec.md`](../openspec/specs/scent-drive/spec.md)  
**Primary Persona:** @persona:puppy-raiser

> Makes the Dog want what real dogs want on a walk: to reach and sniff interesting smells. Scent Spots in a scenario pull the Dog, more so on Autopilot, and some make it Plant or mark, so the Handler has to choose between granting a sniff and winning the Dog's attention back.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `scent-drive:view` | `testId="scent-drive-container"` |
| Interaction Control | `scent-drive:action` | `testId="scent-drive-action-btn"` |
| State Telemetry | `scent-drive:event` | `testId="scent-drive-status-indicator"` |

---

## `settings-screen` — Settings Screen

**Spec:** [`openspec/specs/settings-screen/spec.md`](../openspec/specs/settings-screen/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Enables users to navigate and configure dog profile attributes, app preferences, and account management through organized area tabs in the Settings screen.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `settings-screen:view` | `testId="settings-screen-container"` |
| Interaction Control | `settings-screen:action` | `testId="settings-screen-action-btn"` |
| State Telemetry | `settings-screen:event` | `testId="settings-screen-status-indicator"` |

---

## `simulation-telemetry` — Simulation Telemetry

**Spec:** [`openspec/specs/simulation-telemetry/spec.md`](../openspec/specs/simulation-telemetry/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines the data contract the simulation emits to the app shell when a Stage ends, so results can be shown, stored and mocked.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `simulation-telemetry:view` | `testId="simulation-telemetry-container"` |
| Interaction Control | `simulation-telemetry:action` | `testId="simulation-telemetry-action-btn"` |
| State Telemetry | `simulation-telemetry:event` | `testId="simulation-telemetry-status-indicator"` |

---

## `solid-scenery` — Solid Scenery

**Spec:** [`openspec/specs/solid-scenery/spec.md`](../openspec/specs/solid-scenery/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines scenery as physical and varied: Obstacles that block the Handler and the Dog, leash wraps around them, dense and varied prop placement, and the guarantee that a Stage stays winnable.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `solid-scenery:view` | `testId="solid-scenery-container"` |
| Interaction Control | `solid-scenery:action` | `testId="solid-scenery-action-btn"` |
| State Telemetry | `solid-scenery:event` | `testId="solid-scenery-status-indicator"` |

---

## `stage-action-feedback` — Stage Action Feedback

**Spec:** [`openspec/specs/stage-action-feedback/spec.md`](../openspec/specs/stage-action-feedback/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Tells the user immediately, during a walking Stage, what they just did right or wrong with a Feedback Message (a short text, a game-style effect, a sound and a haptic), so they learn handling the way the app teaches them to reward a Dog: at the moment it happens.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `stage-action-feedback:view` | `testId="stage-action-feedback-container"` |
| Interaction Control | `stage-action-feedback:action` | `testId="stage-action-feedback-action-btn"` |
| State Telemetry | `stage-action-feedback:event` | `testId="stage-action-feedback-status-indicator"` |

---

## `stage-flow` — Stage Flow

**Spec:** [`openspec/specs/stage-flow/spec.md`](../openspec/specs/stage-flow/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines how a Stage starts, ends and is controlled, and how its results are shown.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `stage-flow:view` | `testId="stage-flow-container"` |
| Interaction Control | `stage-flow:action` | `testId="stage-flow-action-btn"` |
| State Telemetry | `stage-flow:event` | `testId="stage-flow-status-indicator"` |

---

## `stage-meters` — Stage Meters

**Spec:** [`openspec/specs/stage-meters/spec.md`](../openspec/specs/stage-meters/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Lets a scenario declare Stage Meters that fill with Meter Points from handled actions during a Stage, shows the Meter Points flying into them, and computes that Stage's handling score from them, so the Stars at the end match what the user saw while playing.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `stage-meters:view` | `testId="stage-meters-container"` |
| Interaction Control | `stage-meters:action` | `testId="stage-meters-action-btn"` |
| State Telemetry | `stage-meters:event` | `testId="stage-meters-status-indicator"` |

---

## `sync-combo` — Sync Combo

**Spec:** [`openspec/specs/sync-combo/spec.md`](../openspec/specs/sync-combo/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Defines the "Sintonía" sync combo that rewards smooth, curved Slack-leash handling with arcade-style game feel and Debrief telemetry.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `sync-combo:view` | `testId="sync-combo-container"` |
| Interaction Control | `sync-combo:action` | `testId="sync-combo-action-btn"` |
| State Telemetry | `sync-combo:event` | `testId="sync-combo-status-indicator"` |

---

## `theory-lessons` — Theory Lessons

**Spec:** [`openspec/specs/theory-lessons/spec.md`](../openspec/specs/theory-lessons/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Gives the user a small library of standalone theory Lessons, mixing text, images and video, to read and revisit between walks, starting with a suggested first-week sequence.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `theory-lessons:view` | `testId="theory-lessons-container"` |
| Interaction Control | `theory-lessons:action` | `testId="theory-lessons-action-btn"` |
| State Telemetry | `theory-lessons:event` | `testId="theory-lessons-status-indicator"` |

---

## `training-node-loop` — Training Node Loop

**Spec:** [`openspec/specs/training-node-loop/spec.md`](../openspec/specs/training-node-loop/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines the standardized four-step structure every Node follows, and the data that describes a Node, so lessons and practice are consistent across content.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `training-node-loop:view` | `testId="training-node-loop-container"` |
| Interaction Control | `training-node-loop:action` | `testId="training-node-loop-action-btn"` |
| State Telemetry | `training-node-loop:event` | `testId="training-node-loop-status-indicator"` |

---

## `ui-feedback` — Ui Feedback

**Spec:** [`openspec/specs/ui-feedback/spec.md`](../openspec/specs/ui-feedback/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Makes every interaction answer back with motion, touch and sound, so the app feels alive, while keeping it quiet, comfortable and accessible when the user wants that.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `ui-feedback:view` | `testId="ui-feedback-container"` |
| Interaction Control | `ui-feedback:action` | `testId="ui-feedback-action-btn"` |
| State Telemetry | `ui-feedback:event` | `testId="ui-feedback-status-indicator"` |

---

## `voice-cues` — Voice Cues

**Spec:** [`openspec/specs/voice-cues/spec.md`](../openspec/specs/voice-cues/spec.md)  
**Primary Persona:** @persona:reactive-dog-handler

> Defines the proactive Cue used to reorient the Dog before it fixates, and the audio options for the Cue.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `voice-cues:view` | `testId="voice-cues-container"` |
| Interaction Control | `voice-cues:action` | `testId="voice-cues-action-btn"` |
| State Telemetry | `voice-cues:event` | `testId="voice-cues-status-indicator"` |

---

## `walk-diary-streak` — Walk Diary Streak

**Spec:** [`openspec/specs/walk-diary-streak/spec.md`](../openspec/specs/walk-diary-streak/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Closes the habit loop between virtual simulation and real-world dog walking by logging homework exercise outcomes in a Walk Diary and tracking a daily activity streak.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `walk-diary-streak:view` | `testId="walk-diary-streak-container"` |
| Interaction Control | `walk-diary-streak:action` | `testId="walk-diary-streak-action-btn"` |
| State Telemetry | `walk-diary-streak:event` | `testId="walk-diary-streak-status-indicator"` |

---

## `walk-novelty` — Walk Novelty

**Spec:** [`openspec/specs/walk-novelty/spec.md`](../openspec/specs/walk-novelty/spec.md)  
**Primary Persona:** @persona:experienced-trainer

> Makes an unpredictable walk truly unpredictable: each kind of change the Handler makes loses its effect when repeated and recovers with time, so the Dog keeps paying attention only to a Handler who varies direction, pace and stops.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `walk-novelty:view` | `testId="walk-novelty-container"` |
| Interaction Control | `walk-novelty:action` | `testId="walk-novelty-action-btn"` |
| State Telemetry | `walk-novelty:event` | `testId="walk-novelty-status-indicator"` |

---

## `world-map-screen` — World Map Screen

**Spec:** [`openspec/specs/world-map-screen/spec.md`](../openspec/specs/world-map-screen/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Presents progression as a World Map the user travels along, so the next lesson is obvious, the path ahead is visible and each completed Node feels like progress.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `world-map-screen:view` | `testId="world-map-screen-container"` |
| Interaction Control | `world-map-screen:action` | `testId="world-map-screen-action-btn"` |
| State Telemetry | `world-map-screen:event` | `testId="world-map-screen-status-indicator"` |

---

## `world-progression` — World Progression

**Spec:** [`openspec/specs/world-progression/spec.md`](../openspec/specs/world-progression/spec.md)  
**Primary Persona:** @persona:first-time-owner

> Defines the four-world progression map, environment boundary collision, multi-cue pedagogical ramp, and World-specific mechanic unlocks.

| Component / Subsystem | CLI / Action / Event | TestID / Selector |
| --- | --- | --- |
| Primary Interface | `world-progression:view` | `testId="world-progression-container"` |
| Interaction Control | `world-progression:action` | `testId="world-progression-action-btn"` |
| State Telemetry | `world-progression:event` | `testId="world-progression-status-indicator"` |

---


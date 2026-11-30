# Proposal

## Why

Image Duels teach by showing good and poor handling, but only 4 of the 29 content Nodes have one (1 in World 6, 3 in World 7). Worlds 1-5, the whole Free path, and the five home Nodes have none (LEA-6).

## What Changes

- Add one Image Duel to each of the 25 Node Checkpoints that lack one: 20 World trail Nodes and the five Home Stretch Nodes (`calm-hands`, `bark-home`, `destroy`, `eat-objects`, `alone-door`). It replaces one text question, so every Checkpoint keeps its three questions.
- Make it a lasting rule: every Node Checkpoint except the onboarding introductory one holds exactly one Image Duel, and a test fails if beta content breaks it.
- A poorer picture shows an ordinary mistake, never yanking, shouting, scolding or physical force.
- Draw 50 new wordless 640x360 pictures with the repo art kit and put them on the LeadMate Design System canvas in Claude Design. A pilot of four pairs is approved by the user before the rest are drawn.
- Author prompt, picture descriptions and explanation in Spanish and English in `content/beta/`, and bump the beta `contentVersion`.
- Bundle the pictures in the app and raise the bundled art budget from 8 MB to 12 MB.
- Out of scope: the onboarding introductory Node, the Checkpoint timer, the Debrief (it stays text only), any change to how a duel looks or behaves, the content validator, and promotion or publication to stable.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `image-duel-checkpoint`: every Node Checkpoint except the onboarding introductory one holds exactly one Image Duel, whose poorer picture is an ordinary mistake.
- `training-node-loop`: a trail Checkpoint question is either a three-option text question or an Image Duel.

## Impact

- Content: `content/beta/nodes/<node-id>/` (`node.yaml`, `es.md`, `en.md`, `media/`) for 25 Nodes, and `content/beta/pack.yaml`.
- Art: `scripts/art/nodes/<node-id>/`, `scripts/art/lessons/_kit/`, `scripts/render-lesson-art.mjs`, `assets/nodes/`, `src/shell/content/nodeMediaRegistry.ts`.
- Docs: `GLOSSARY.md` (Image Duel) and `docs/content/lesson-guide.md`.
- Tests: a new beta content test.
- App size grows by about 3.4 MB. No runtime code, schema or `minAppVersion` change.
- Claude Design: new artboards on the existing canvas, which anyone with its link can view. Existing artboards are not edited.

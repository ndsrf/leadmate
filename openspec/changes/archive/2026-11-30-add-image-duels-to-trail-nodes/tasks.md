# Tasks

For each Node: draw its pair (design.md shot list), render it into the Node's `media/` folder, replace the listed text question in `node.yaml`, `es.md` and `en.md` with the duel, review the pair at 280 pt wide, and add both pictures to the canvas row "Image Duels" without changing existing artboards. A content task is done when `npm run content:validate -- --channel beta` passes.

## 1. Preparation

- [x] 1.1 Add the kit symbols the shot list needs to `kit.mjs`; verify `kit.mjs` regenerates `kit.svg` and `render-lesson-art.mjs` leaves existing Lesson art unchanged.
- [x] 1.2 Raise `BUDGET` to 12 MB with a dated comment, and fix the hard-coded "8 MB" message and header comment; verify the render script reports the new limit.
- [x] 1.3 Add the duel rules to `docs/content/lesson-guide.md` (one per Node Checkpoint except onboarding, judges the Handler's choice, no yanking, shouting, scolding or force, better description reads as the answer); verify it agrees with `GLOSSARY.md`.

## 2. Pilot

- [x] 2.1 Draw the pairs for `dog-as-dog`, `home-rest`, `calm-first` and `scooter-crossing`, review them at 280 pt and add the eight artboards to the canvas; verify by listing the canvas files.
- [x] 2.2 Get the user's approval of the pilot pictures before drawing any other pair; verify the approval is given in the session.
- [x] 2.3 Author the four pilot duels in ES and EN; verify validation.

## 3. Worlds 2-3 (6 duels)

- [x] 3.1 `harness-ritual`, `doorbell-mat`, `poste-practice`; verify validation and a picture review.
- [x] 3.2 `walk-distraction`, `blind-corner`, `slack-u`; verify validation and a picture review.

## 4. World 4 (4 duels)

- [x] 4.1 `leave-it-intro`, `calm-zone-intro`; verify validation and a picture review.
- [x] 4.2 `close-narrow-street-pass`, `urban-mix`; verify validation and a picture review.

## 5. Worlds 5-6 (6 duels)

- [x] 5.1 `park-jogger`, `park-mix`; verify validation and a picture review.
- [x] 5.2 `park-nose-on`, `park-keep-fresh`, `park-plant-mark`, `park-not-that-one`; verify validation and a picture review.

## 6. Home Stretch Nodes (5 duels)

- [x] 6.1 `calm-hands` (not `tq1`), `bark-home`; verify validation, a picture review and that every age band shows the duel's own wording.
- [x] 6.2 `destroy`, `eat-objects`, `alone-door`; verify validation and a picture review, checking that the `alone-door` pictures read as panic.

## 7. Integration

- [x] 7.1 Add a test that every Node in `content/beta` has three Checkpoint questions with exactly one Image Duel, in ES and EN; verify it passes and fails when one duel is removed.
- [x] 7.2 Run the default art render to bundle the pictures, set beta `contentVersion: 11`, and run `npm test`, `npm run typecheck` and content validation; verify all pass.
- [x] 7.3 Play one Checkpoint per World and one Home Stretch Node in the web build in both languages; verify pictures load, order shuffles, badges appear only after answering, the 15 s timer leaves time to compare and the Debrief shows a missed duel readably.

## Workflow follow-up

- Promote beta to stable, run `release:prepare` and publish.
- Archive the change.

# Design

## Context

See proposal.md. The Image Duel kind, its validation, shuffling and bundled media already work (spec `image-duel-checkpoint`), so this is art, content and one test. Constraints:

- Art rules: kit symbols, `tokens.json` palette, no words and no badges (`docs/content/lesson-guide.md`).
- The bundled art budget (`BUDGET` in `scripts/art/lessons/_kit/svg.mjs`) is 8 MB and 7.86 MB is used.
- A duel has the same timer as a text question (15 s by default). A missed duel shows in the Debrief as text: prompt, the better picture's description, explanation.
- The Home Stretch Nodes are Stops of World 2 while the Dog has that Concern, and otherwise sit in Other Home Behaviours.
- `calm-hands` takes the `tq1` question and explanation from the app's per-age-band wording, which would overwrite a duel placed there.
- `content/stable` is at `contentVersion` 8 and beta at 10, with unrelated text differences in four Nodes and Lessons.
- Analytics already records the Node, question index, result, seconds to answer and content version, so duel and text answers can be told apart without new events.

## Goals / Non-Goals

**Goals:**
- 25 duels whose answer can be judged from the pictures alone at phone size, by someone who read the Node's theory.

**Non-Goals:**
- No runtime, schema, validator or UI change. No new question kind. No change to the timer or the Debrief.

## Decisions

1. **Replace, don't add.** The duel takes the place (same index) of a text question, so three questions still cover three points. The picture decides which: if a pair cannot be read at phone size, it moves to another of the Node's points. In `calm-hands` it is never `tq1`. *Alternative:* a fourth question. Rejected: it breaks the three-question rule and lengthens every Node.
2. **New scenes, repo SVG as source.** Draw each pair in `scripts/art/nodes/<node-id>/duel-*.svg`, then put the same SVG, kit symbols inlined, on a 640x360 canvas artboard named `<node-id>-duel-<name>`, in a new row "Image Duels". This is the documented pipeline: canvas exports cannot pass the palette and word checks. *Alternative:* reuse Lesson do/don't pictures without badges. Rejected: the user just saw them with the answer marked.
3. **Pilot first.** `dog-as-dog`, `home-rest`, `calm-first` and `scooter-crossing` (a top-down scene, the biggest legibility risk) go on the canvas, and the user approves them before the other 21 are drawn.
4. **Same stage, one difference.** Both pictures of a pair share backdrop, framing and props; only what the question asks about changes. No clocks, hearts, stars or attention marks on one side only.
5. **Ordinary mistakes only.** Poorer pictures never show yanking, shouting, scolding or force. *Alternative:* show them, crossed out after the answer. Rejected: the picture still teaches what the action looks like.
6. **Top-down for positions.** Shields, corners and walking paths use `top-*` pieces.
7. **New kit symbols only where needed**, added in `kit.mjs` (for example a Dog lifting a leg, a turned-away seated Person, a window with a curtain).
8. **Rule enforced by a test, not the validator.** A test over `content/beta` requires exactly one duel per content Node. *Alternative:* a validator rule. Rejected: it would reject older packs, including today's stable.
9. **Budget.** Raise `BUDGET` to 12 MB with a dated comment. The four existing pairs average 67 kB per picture, so 50 more add about 3.4 MB, to about 11.2 MB. *Alternative:* render Node media at 960 px. Rejected: new and old duels would differ in sharpness.
10. **Beta only.** Author in `content/beta/`, `contentVersion` 11, `minAppVersion` stays 1.4.0.

## Shot list

"Replaces" is the text question removed (subject to decision 1). The better picture is listed first; the app shuffles the order. `*` marks the pilot.

| Node | Replaces | Prompt (ES) | Better | Poorer |
| --- | --- | --- | --- | --- |
| `dog-as-dog` * | tq3 | Llegas a casa. ¿Cuándo lo saludas? | Person crouches and strokes the Dog standing on four paws | Same greeting while the Dog jumps up |
| `home-rest` * | tq2 | {name} te da con el hocico. ¿Qué haces? | Seated Person turned away, hands in lap | Seated Person turned to the Dog, stroking its head |
| `calm-first` * | tq2 | Ladra a la visita. ¿Qué haces? | Person stands still and silent, arms down | Person offers a treat to the barking Dog |
| `harness-ritual` | tq3 | Acercas el arnés y salta. ¿Qué haces? | Harness held at the chest, waiting | Harness lowered to the Dog while it jumps |
| `doorbell-mat` | tq3 | ¿Cuándo le das la golosina en la alfombra? | Treat given to the Dog lying relaxed on the mat | Treat given while the Dog stands, whining at the door |
| `poste-practice` | tq1 | La correa se tensa. ¿Qué haces? | Feet planted, hand at the waist | Steps forward after the pulling Dog |
| `walk-distraction` | tq2 | Viene un monopatín. ¿Qué haces? | Top-down: both move aside early, scooter far | Top-down: both walk straight into its path |
| `blind-corner` | tq3 | ¿Cómo doblas la esquina ciega? | Top-down: wide side, Dog beside the Person | Top-down: along the wall, Dog ahead |
| `slack-u` | tq3 | ¿Dónde llevas la mano de la correa? | Hand still at the waist, leash in a U | Arm stretched forward after the Dog, leash in a U |
| `leave-it-intro` | tq3 | Dices «Déjalo» y se gira. ¿Cómo lo premias? | Treat from the hand, food left behind | Dog eats the food on the ground |
| `calm-zone-intro` | tq2 | Sin escudo cerca, ¿cómo pasas a otro perro? | Top-down: Person between the two dogs | Top-down: own Dog on the other dog's side |
| `scooter-crossing` * | tq2 | Viene un patinete rápido. ¿Qué haces? | Top-down: both behind the parked car | Top-down: both beside a lamp post, in view |
| `close-narrow-street-pass` | tq2 | ¿Cómo acortas la correa en una acera estrecha? | Gathered gently, soft curve, Dog close | Wrapped round the hand and held rigid |
| `urban-mix` | tq3 | Viene un patinete y no responde a «Vamos». ¿Qué haces? | Person turns and walks away, Dog following | Person stands and waits as it approaches |
| `park-jogger` | tq2 | Ves un corredor a lo lejos. ¿Qué haces? | Leash gathered in folds, Dog near | Full long leash out, Dog far towards the runner |
| `park-mix` | tq2 | Ha pasado bien una bici. ¿Y ahora? | Sniffing pause on the grass, away from the path | Running and playing along the path |
| `park-nose-on` | tq2 | Mientras olfatea, ¿cómo va la correa? | Slack U | Taut |
| `park-keep-fresh` | tq1 | ¿Qué paseo mantiene atento a {name}? | Top-down path with a stop and turns both ways | Top-down path repeating the same left turn |
| `park-plant-mark` | tq2 | Levanta la pata en una farola. ¿Qué haces? | Person waits, leash slack | Person offers a treat mid-mark |
| `park-not-that-one` | tq2 | ¿Cuándo usas el premio gordo? | Handful of treats when the Dog turns from food to the Person | The same handful on an empty path |
| `calm-hands` | tq2 | ¿Cuándo marcas? | Treat given while the Dog is calm near the hand | Treat given while it lunges at the hand |
| `bark-home` | tq1 | Ladra a la ventana. ¿Qué haces? | Closing the curtain on the barking Dog's view | Treat given while it barks at the window |
| `destroy` | tq2 | Muerde un zapato. ¿Qué haces? | Swapping the shoe for a chew toy | Sitting and waiting while it chews the shoe |
| `eat-objects` | tq2 | Corre con un calcetín. ¿Qué haces? | Crouching with a treat as the Dog holds the sock | Chasing the Dog with the sock |
| `alone-door` | tq2 | Babea y araña la puerta. ¿Qué haces? | Opening the door | Waiting outside it |

Prompts may be tightened during authoring. Each `why` starts from the replaced question's explanation. Picture descriptions say what is shown without judging it, and the better one must read as the answer to the prompt.

## Risks / Trade-offs

- [A pair is ambiguous at 280 pt] → Review a contact sheet at phone width, redraw, or move the duel to another point.
- [`alone-door`: reading panic as protest would teach the wrong thing] → Both pictures show drool and scratching clearly, and the explanation names panic.
- [`calm-first` and `bark-home` share the "treat while barking" mistake] → Different scenes (visitor, window) and different better choices.
- [`poste-practice`, `slack-u` and `leave-it-intro` resemble their Lesson do/don't pictures, since the handling is the same] → New framing and no badges; recognising it is acceptable as recall.
- [A duel loses a point the replaced question covered] → Check the three points per Node while authoring.
- [Reading two pictures runs past the 15 s timer] → Keep it; revisit if playtests or `seconds_to_answer` show it.
- [App grows about 3.4 MB] → Accepted; recorded in the budget comment.
- [Art reaches users only through a release or content publish] → Promotion is a follow-up, because stable also lags beta in unrelated files.

## Migration Plan

Merge with content in beta. Later: promote, run `release:prepare` and publish. Rollback is reverting the content and re-publishing the previous pack; Node ids and progress are untouched.

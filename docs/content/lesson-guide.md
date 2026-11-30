# Writing a theory Lesson

See also [Content Pack Format](../../content/FORMAT.md) for the pack file layout, schema, channels, and authoring workflow.

How to write the theory Lessons of the Library and the trails, their illustrations and the Checkpoint questions that
test them. A Lesson is plain data (`theoryLesson()` in `src/shell/lessons/content.ts`); its words live in the Spanish
catalog (`src/i18n/es.ts` for the first week, `src/i18n/es.trail.ts` for the trails) and its pictures in
`scripts/art/lessons/`. `src/shell/lessons/conformance.test.ts` checks every theory Lesson against the rules below.
Content that is not final yet is listed in [stand-in-content.md](stand-in-content.md).

## Voice

- Speak to the reader as **tú**: warm, calm, concrete. A friend who trains dogs, not a manual.
- Short sentences. One idea per paragraph. Prefer verbs to nouns ("frena" over "realiza una detención").
- No jargon without a gloss: the first time a term appears ("refuerzo", "umbral", "marcar"), say what it means in
  plain words in the same sentence.
- The dog in the examples is the reader's own: write `{name}` and the app fills in the Dog's name, or "tu perro" when
  it has none (capitalised at the start of a sentence). The Dog may be male or female and the app does not ask, so a
  text with `{name}` uses no word that agrees with the Dog: say what it does ("se sienta", "se tumba", "con calma",
  "en tensión", "junto a tu pierna") instead of how it is ("sentado", "tranquilo", "tenso", "pegado"), and repeat the
  name rather than "él". Words that agree with something else ("el arnés", "el cuerpo rígido") are fine; generic "tu
  perro" stays masculine, as elsewhere in the app. Never quote the name as something said (`«{name}»` would read
  «tu perro»): write "dices su nombre". `i18n.test.ts` checks the common cases.
- The reader is "tú"; never assume their gender: no adjective that agrees with the reader ("quieto", "tranquilo",
  "listo"); say what they do instead ("sin moverte", "te paras", "con calma").
- Name what the reader will feel ("es normal que al principio tarde minutos") so they do not give up.
- No exclamation marks in the body; the tip may have one.

## Method rules (non-negotiable)

LeadMate teaches reward-based handling in the spirit of **LIMA** (least intrusive, minimally aversive):

1. Reinforce what you want: mark the right moment and pay it (food, sniffing, moving on). Never punish what you do not
   want; make it not pay instead (stop, wait, take distance).
2. **No** corrections, leash pops, jerks, "no" shouted, scruffing, alpha rolls, spray bottles, shake cans, prong,
   choke or shock collars. Do not mention them even as "don't do this" in the do / don't block: the "don't" side is a
   common, well-meant mistake (moving on while the leash is tight, repeating the cue, rewarding too late), never abuse.
3. Welfare first. A dog that is overwhelmed cannot learn: "si dudas, más distancia". Give an exit (turn around, leave,
   end the session) in every Lesson that deals with triggers.
4. Explain behaviour by learning and emotion (habit, expectation, excitement, fear), never by dominance, spite or
   "testing you".
5. Promise progress, not miracles: say how long it usually takes and what a good first step looks like.
6. Safety: no tips that put the dog, the person or others at risk (no wrapping the leash round the hand, no letting go
   near traffic).

## The pattern

Every theory Lesson has these sections, in this order; `theoryLesson()` emits it, so authors fill keys, not layout.
Under the Lesson's prefix (`lesson.<n>` or `trail.<id>`):

| Block | Keys | What it says |
| --- | --- | --- |
| heading + text | `heading`, `hook` | The problem the reader recognises, in their words ("Tira en cuanto ve la puerta abierta"). 40-70 words. |
| "Por qué pasa" + text | `why` | The behaviour science in plain words: what the dog learned, what it feels, why the usual reaction makes it worse. 60-110 words. |
| image 1 | `image.1.alt`, `image.1.caption` | The concept diagram (leash shapes, body signals, positions). |
| "Cómo hacerlo" + steps | `step.1` ... `step.n` | 3-6 numbered steps, each one action the reader can do, 12-30 words. |
| Lesson Animation (optional) | `animation.alt`, `animation.caption` | A short silent clip of the steps (see "Adding an animation"). |
| example | `example.title`, `example.text` | The worked example (recipe below). 60-110 words. |
| image 2..n | `image.<n>.*` | A scene or sequence: what the example looks like. |
| "Errores comunes" + do / don't | `do`, `dont` | One common mistake (`dont`) and its fix (`do`), each 15-40 words. Optional art per side. |
| YouTube video (optional) | `video.alt`, `video.caption` | Only where a relevant video exists **in the Lesson's language**: an id per language in `lessonMedia.ts` (`youtube: { es: '<id>' }`); with none for the active language the block is left out. Lessons still wanting one are listed in [stand-in-content.md](stand-in-content.md). |
| tip | `today` | "Prueba hoy": one small, concrete thing to try on the next walk. 15-35 words. |
| takeaways | `takeaway.1` ... `takeaway.n` | 2-4 one-line summaries, each 5-15 words. |

A Lesson that needs a safety note up front (the professional-help note of the biting Lessons, the vet note of the
eating-objects Lesson) passes `notice: '<catalog key>'` to `theoryLesson()`: a `notice` block is emitted before the
heading, and the note is one shared catalog key reused wherever else it is needed (a Fix, for example).

The title (`title`) stays short (2-6 words); the section headings ("Por qué pasa", "Cómo hacerlo", "Errores comunes")
are shared catalog keys.

### Word bounds

The reading text (headings, including the shared section headings, hook, why, steps, example, do / don't, tip,
takeaways; not captions or alt text) is **350-700 words**, aiming for 420-550. Reading time is computed from it (180 words per minute plus 10 s per image or
Lesson Animation, 30 s per YouTube video), so never write minutes by hand.

### Worked example recipe

One paragraph, present tense, in this order:

1. **Who and where**: `{name}` and "tú" in a named, ordinary place ("la esquina de la panadería", "el portal").
2. **What the dog does**: the trigger and the first sign (ears forward, weight on the front legs, the leash
   straightening).
3. **What you do**: the steps of the Lesson, by name, with the timing ("en cuanto", "antes de").
4. **What happens**: the dog's response and the reward, and how the next repetition is a little easier.

Keep it realistic: one hiccup is fine ("la primera vez tarda"), a miracle is not.

## Illustrations

Each Lesson has **at least two** illustrations (image blocks and do / don't art both count): one concept diagram and
one scene or do / don't pair. Every picture shows **one** idea from the text and its caption names that idea.

### Style rules

- SVG in `scripts/art/lessons/<lesson-id>-<n>.svg` (or `-do` / `-dont`), `viewBox="0 0 640 360"`.
- Build from the kit in `scripts/art/lessons/_kit/kit.svg` with `<use href="#dog-walk"/>` and friends: the same Dog
  (drawn as the app's mascot, whatever the reader's Dog looks like) and Person in every Lesson. Position with `transform="translate(x y)"`, mirror with `scale(-1 1)`, size
  with `scale()`; do not redraw the cast.
- Colours: only the palette of `src/shell/ui/tokens.json` (`color`, `mascot`, `coat`); the render script rejects
  anything else. Ink outlines (`stroke` ink, 2.5-4 wide), flat fills, no gradients, no shadows other than the kit's
  ground shadow.
- **No words** in the picture (no `<text>`): meaning comes from shapes, arrows, check / cross badges and numbers in
  circles. Words go in the caption, which is localised.
- Legible at **320 pt** wide (half size): key shapes at least ~24 px in the 640 canvas, outlines at least 2.5 px, no
  fine detail that carries meaning.
- Right versus wrong is told by the check / cross badges (`#badge-check`, `#badge-cross`), never by colour alone.
- **Image Duel art rule**: Duel images in Node Checkpoints follow a distinct rule from Lesson illustrations: duel images are wordless, 640x360, and carry **NO badges, words, or right/wrong hints** (the app adds check/cross badges dynamically after answering). One image set in `media/` serves both languages; alt text is localized per language in the Node's `<lang>.md`.
- Frame the cast large: scale the Person and Dog group 1.1-1.3 in a single scene (a Lesson picture shows at about
  280 pt wide on a phone). Two-panel diagrams split at x = 320 with a dashed ink line and scale each side 0.8-0.9.
- Use `#sky` (no sun) when the corners carry badges or arrows, `#backdrop` (with sun) for plain scenes,
  `#backdrop-indoor` at home.
- Leashes: with the Dog 200 to the right of the Person, `#leash-u`, `#leash-j`, `#leash-taut` (walking hand) and
  `#leash-still-u`, `#leash-still-taut` (Poste stance) join hand and harness exactly. Any other leash is the same
  path drawn twice: `stroke="#1E2A3A" stroke-width="8.5"`, then `stroke="#6FAF73" stroke-width="4.5"`, round caps.
- Put the caption and alt keys on the root element (`data-caption="…" data-alt="…"`); the contact sheet reads them.
  A do / don't picture names its `do` / `dont` key in both.
- Preview every symbol: `node scripts/lesson-art-sheet.mjs --kit` (or `--kit dog- person` for some).

### Shot list

Write the shot list before drawing; review it together with the text. One entry per picture:

```
<lesson-id>-<n>  (concept | scene | do | dont)
  shows:    the one idea, in a sentence
  kit:      dog-pull, person-still, leash-taut, badge-check, ...
  layout:   who is where, what points at what
  alt:      what a screen reader says (what it shows)
  caption:  the idea it names (what it means)
```

### Adding an animation

A Lesson Animation is a short silent clip (about 8 s, 16:9, no text) shown right after the steps, generated with
Gemini / Veo and hosted outside the app (ADR [0016](../adr/0016-hosted-lesson-animations-and-youtube-origin.md)).
Adding one needs no code change:

1. **Key**: lowercase letters and digits in `-`-separated runs, normally the Lesson id (`calm-leash`). Anything else
   (a `/`, a `.`, a capital, a full address) is refused and fails `conformance.test.ts`.
2. **`lessonMedia.ts`**: add `animation: '<key>'` to the Lesson's entry in `LESSON_MEDIA`; `theoryLesson()` places the
   block after the steps.
3. **Catalog**: `<prefix>.animation.alt` (what the clip shows, beat by beat) and `<prefix>.animation.caption` (the
   one idea).
4. **Poster**: a scene `scripts/art/lessons/<lesson-id>-anim.svg` showing the clip's first beat, drawn from the kit
   like any picture but with no badges, arrows or numbers (it is also the clip's first frame). It must differ from the
   Lesson's other pictures. Render it with `node scripts/render-lesson-art.mjs <lesson-id>-anim`.
5. **Prompt book**: a `## <key>` entry in [lesson-animation-prompts.md](lesson-animation-prompts.md) with the beats,
   the Lines, a full prompt, a target timeline and acceptance checks; the test fails without it. Generate, export and
   upload the clip as the book says, and list it in [stand-in-content.md](stand-in-content.md) until it passes its
   checks.
6. **Timeline and Lines**: save the entry's target timeline as `docs/content/animations/<key>.json`, replaced by the
   measured one once the clip exists, and upload it next to the clip. Each Line (a word the Person says, shown as a
   subtitle) needs a catalog key `<prefix>.animation.line.<id>` holding its text; mark it `voice: cue` or
   `voice: marker` when it is the Cue or the Marker word. `conformance.test.ts` checks the file, the catalog keys
   and that the prompt book lists the same beats and Lines.

### Rendering and review

```
node scripts/render-lesson-art.mjs            # SVG -> assets/lessons/*.png + lessonArtRegistry.ts
node scripts/render-lesson-art.mjs <name>     # one picture
node scripts/lesson-art-sheet.mjs             # contact sheet: every picture, caption and a 320-pt copy
```

Look at the PNGs (not the SVG source) at 320 pt before calling a picture done.

**Claude Design canvas.** The LeadMate Design System canvas in Claude Design is the review surface: each picture is
added there as a 640x360 artboard named by its key (World 6 Stretch 1 sits in the row "World 6 · Stretch 1 art"). The
canvas export is **not** used as the shipped file: the trial (`theory-unpredictable-walks-1`) showed that the canvas
holds HTML artboards, not kit-built SVG, so palette and no-words checks cannot run on its export. The repo SVG is the
source: draw in `scripts/art/lessons/`, render with `render-lesson-art.mjs`, then put the same SVG (kit symbols inlined
by `inline()` in `_kit/svg.mjs`) on the artboard. New kit symbols go in `_kit/kit.mjs` (run it to rewrite `kit.svg`).
Node media (an Image Duel pair) is drawn with the same kit but kept apart, in `scripts/art/nodes/<node-id>/` (so a
default render never sweeps it into `assets/lessons`), and rendered straight into the Node's `media/` with
`node scripts/render-lesson-art.mjs --src scripts/art/nodes/<node-id> --out content/beta/nodes/<node-id>/media
--registry <a scratch file>`: the SVG name is the media file name, and no Lesson registry entry is written. A
default run of `render-lesson-art.mjs` (no `--src`) also renders every `scripts/art/nodes/<node-id>/` to
`assets/nodes/<node-id>/` and writes `src/shell/content/nodeMediaRegistry.ts`, keyed by the pack path
(`nodes/<node-id>/media/<file>.png`), so the bundled baseline shows the Node's pictures with no content host. Re-run it
after adding or changing Node art: `bundledNodeMedia.test.ts` fails when a duel image of the stable baseline is not
bundled, or when the bundled bytes differ from the stable pack's.

The How-to-play Lessons show captures of the real controls instead of drawings. `scripts/capture-controls.mjs` stages
each one (fixed seed, scripted input, fixed date), rings the control and writes `assets/lessons/howto-<lesson>-<n>.png`
into the same registry; their caption and alt are the Lesson's `c<n>` keys. It needs both dev servers
(`npm run sim:dev` and `npx expo start --web`; pass `--app <url>` for another port). Re-run it whenever a control's
look changes, and keep the How-to-play text to what the screen actually shows.

## Checkpoint questions

Each trail Node asks three questions on the theory Lesson just before it, keys
`node.<slug>.tq<n>.{question,right,wrong1,wrong2,why}` in `es.trail.ts`.

- The three questions test **three different points** of the Lesson: typically the why, a step (timing or order) and
  the common mistake. Never three wordings of one point.
- Every answer is in the Lesson text; a reader who read it carefully gets 3 of 3.
- Distractors are **plausible real mistakes**, ideally from the Lesson's "don't" side or a misreading of a step; never
  jokes, never "Ninguno" or "No hace falta", never an aversive method.
- Options have **similar length** (the longest is at most ~1.5 times the shortest) and the same grammatical form, so
  the right answer is not the longest or the only precise one.
- Questions are short (at most ~60 characters); options at most ~50 characters, so three fit a phone screen.
- `why` is one sentence: why the right answer is right, in the Lesson's words. The Debrief shows it after a miss.
- Author the right answer first (`right`); the screen shuffles the order every time.

### Image Duel questions

An **Image Duel** is a Checkpoint question with two stacked wordless pictures, where the user taps the better handling. The screen shuffles top/bottom order on presentation and displays check/cross badges and explanation only after answering.

#### Rules

- **One per Checkpoint**: every Node Checkpoint, trail or Home Stretch, holds exactly one Image Duel among its three questions; the other two are text questions. The onboarding introductory Node holds none. The duel replaces a text question, so the three still test three different points, and it tests a point the Node teaches (in its theory Lesson or its exercise).
- **The Handler's choice**: a duel always judges what the Handler does, including when to act. The two pictures may differ only in what the Dog is doing at that moment; then the prompt asks when to act, never which Dog is better off.
- **Ordinary mistakes only**: the poorer picture is a common, well-meant mistake. Neither picture ever shows yanking, shouting, scolding or physical force.
- **Descriptions**: say what each picture shows without judging it. The better one must read as the answer to the prompt, because the Debrief shows it, with the prompt and the `why`, after a miss.
- **Own wording**: a Node that words a text question per age band (`calm-hands` `tq1`) keeps its duel at another index.
- **One difference**: both pictures share backdrop, framing and props; only what the prompt asks about changes. No clock, heart, star or attention mark on one side only. Draw positions (shields, corners, walking paths) top-down with the `top-*` pieces.
- **Legible at 280 pt wide**: review both pictures at that width before calling them done.

#### Schema

| Field | Type | Required | Allowed Values | Description |
| --- | --- | --- | --- | --- |
| `kind` | `string` | **Yes** | `text`, `duel` | Question kind; "duel" for an Image Duel (omit for a text question) |
| `images` | `string[]` | **Yes** | - | Exactly two distinct image files in the Node media/ folder, wordless and without right/wrong badges |
| `correct` | `number` | **Yes** | - | Index (0 or 1) of the better image; the app shuffles top/bottom order when shown |

#### Authoring syntax

In `nodes/<node-id>/node.yaml`:
```yaml
checkpoint:
  - {} # standard text question
  - kind: duel
    images:
      - autopilot.png
      - turn-and-look.png
    correct: 1
```

In `nodes/<node-id>/<lang>.md` (e.g. `es.md` and `en.md`), one `### N` subsection per checkpoint entry:
```markdown
### tq2
¿Qué guía mantiene la atención de {name}?
- [ ] La guía camina mirando el móvil
- [ ] La guía gira y mira a {name}
- why: Girar y mirar invita a {name} a buscarte.
```
- First line: the question prompt.
- Next two lines: two alt-text description lines in image order (matching `images` in `node.yaml`), usually written as `- [ ]`. An optional `- [x]` mark on the correct image's line is accepted by the validator; it must agree with `correct` in `node.yaml`.
- `- why:` the one-sentence explanation shown after answering.

#### Compatibility (`minAppVersion`)
Any pack that includes Image Duel questions must declare `minAppVersion: 1.1.0` (or higher) in `pack.yaml`. Older apps will reject the pack and keep their bundled baseline.

#### Art rules for duels
- **Dimensions**: 640x360.
- **Wordless**: no text inside the images.
- **No right/wrong badges or hints**: duel images carry **NO badges (`#badge-check`, `#badge-cross`)**, words, or right/wrong hints. Badges are added by the app dynamically after answering.
- **Single image set**: one pair of images in `nodes/<node-id>/media/` serves both Spanish and English.
- **Alt text per language**: localized descriptions are authored in `<lang>.md`.

## Per-Lesson brief (for an author or a subagent)

The pilots (`calm-leash`, `theory-poste`) set the bar; read both, in the catalog and on the contact sheet, before
starting. One Lesson per author; Lessons can be written in parallel because each touches only its own keys and files.

**Setup** (in a worktree of its own)

- Reset the worktree to the commit the brief names (`git reset --hard <sha>`) and check that
  `scripts/art/lessons/_kit/kit.svg` exists.
- Link the dependencies (`ln -s <main checkout>/node_modules node_modules`) and copy the gitignored
  `src/shell/simHtml.generated.ts` from the main checkout, so `tsc` passes. Commit neither.
- Run one shell command per call: compound commands (a heredoc followed by `cd`) may be refused in a worktree.

**Inputs**

- This guide, the kit (`scripts/art/lessons/_kit/kit.svg`, previewed with `--kit`) and the two pilots.
- The Lesson's current text (its `lesson.<n>.*` or `trail.<id>.*` keys) and its place: the Day, or the trail Stretch
  and the Node after it.
- For a trail theory Lesson, the Node's Checkpoint keys `node.<slug>.tq1..3.*` and recap `node.<slug>.recap1`.

**Steps**

1. Write the shot list (2-4 pictures, at least one concept and one scene or do / don't pair) and check each picture
   against the text it illustrates.
2. Write the Spanish text into the catalog under the Lesson's prefix, replacing the old `p1` / `p2` / `tip` /
   `image.*` keys: every key of the pattern table, `image.<n>.alt` / `.caption`, and `video.*` only if the Lesson
   keeps its video. Remove the keys the Lesson no longer uses.
3. Draw the SVGs in `scripts/art/lessons/<lesson-id>-<n>.svg` (and `-do` / `-dont`), render them with
   `node scripts/render-lesson-art.mjs <names…>`, and **look at the PNGs** (open them) at full size and at 320 pt on
   the contact sheet (`node scripts/lesson-art-sheet.mjs <lesson-id>`). Fix and re-render until each picture shows its
   one idea clearly at 320 pt and nothing overlaps (badges, sun, arrows).
4. Switch the Lesson in `src/shell/lessons/content.ts` to `theoryLesson(id, { keys, images, steps, takeaways,
   compare?, animation?, video?, day? })` and add it to [stand-in-content.md](stand-in-content.md) until a person has
   reviewed it.
5. For a trail theory Lesson: rewrite `node.<slug>.tq1..3.*` so each question tests a different point of the new text
   and each `why` uses the Lesson's words; update `node.<slug>.recap1` if the Lesson's core idea changed; point the
   Node's recap card at the Lesson's clearest picture (`recapPrimer(slug, { art: '<name>' })` in
   `src/shell/nodes/content.ts`). The game's controls belong to the How-to-play Lessons and the recap's second card
   (`recap2`): describe what the handler does on a real walk, not which button to press, and leave those keys alone.
   If the Checkpoint uses an Image Duel, ensure duel images are 640x360, wordless, and free of badges or hints; provide
   localized alt texts in image order in `<lang>.md`; and ensure `pack.yaml` sets `minAppVersion: 1.1.0`.
6. Check: `npx jest src/shell/lessons src/shell/nodes src/i18n` passes, the conformance test included.

**Outputs** (all in the change, nothing else touched): the shot list (in the hand-off message), the catalog keys,
the SVG sources, the rendered PNGs and the regenerated `lessonArtRegistry.ts`, the `content.ts` entry, and for trail
Lessons the Checkpoint and recap keys. `lessonArtRegistry.ts` is generated: when merging parallel work, re-run
`node scripts/render-lesson-art.mjs` instead of merging it by hand.

## Stand-in content

The app shows no "provisional" badge. A Lesson, video, clip, Mission or Fix that is not final yet is listed in
[stand-in-content.md](stand-in-content.md) until its text and pictures are final **and a person has reviewed it** for
training accuracy and tone; then it leaves the list.

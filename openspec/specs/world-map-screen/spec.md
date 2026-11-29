# world-map-screen Specification
- **Feature Map Section:** `world-map-screen`
- **Personas:** @persona:first-time-owner


## Purpose
Presents progression as a World Map the user travels along, so the next lesson is obvious, the path ahead is visible and each completed Node feels like progress.

## Requirements

### Requirement: Map of Worlds and Nodes
The system SHALL show the World Map as a continuous winding trail traversing titled World regions, rendering active worlds with visible Stops along the path, the immediately next locked world with an unlock requirement banner, and subsequent locked worlds as compact collapsible headers. Every collapsible world header SHALL provide visible chevrons (▼ to expand, ▲ to collapse) indicating its state and SHALL toggle expansion when activated.

#### Scenario: Worlds listed
- **WHEN** the World Map is shown
- **THEN** every World appears in order with its title, its completed-over-total Stop count ("X de Y paradas"), and its thematic topic summary

#### Scenario: Locked World
- **WHEN** a World is not yet unlocked
- **THEN** it appears with its unlock requirement and its Stops are not openable

#### Scenario: Active World path connectors
- **WHEN** an active or unlocked World is displayed
- **THEN** completed Stop segments connect via solid ink-outlined paths and upcoming or locked segments connect via dashed dotted trails

#### Scenario: Next locked World banner
- **WHEN** a World is the first locked World in sequence
- **THEN** it displays an unlock requirement banner above its path naming the preceding World and its final missing Stop

#### Scenario: Subsequent locked Worlds collapsed
- **WHEN** a World follows an already-locked World
- **THEN** it is displayed as a compact collapsible header row with a lock icon, and tapping the header toggles inline expansion of its trail

#### Scenario: Expanded locked or Coming-soon World shows collapse chevron
- **WHEN** a locked World or Coming-soon World is expanded
- **THEN** its header row displays an upward chevron ("▲") and activating the header collapses it back to its compact header row

#### Scenario: Screen reader on expanded locked World
- **WHEN** a screen reader focuses the header of an expanded locked or Coming-soon World
- **THEN** it is announced as a button with the World title and that activating it collapses the preview ("Cerrar adelanto"), with expanded state true

#### Scenario: Plus badge tap target on header
- **WHEN** the user taps the Plus badge on an expanded or collapsed Plus-tier World header
- **THEN** the Paywall opens and the World header does not toggle its expansion state

#### Scenario: Expanded locked World choice kept while visiting a Stop or Paywall
- **WHEN** the user expands a locked or Coming-soon World, visits a Stop, the Paywall, or Settings and returns to the World Map
- **THEN** that World is still expanded and the map is at the same scroll position

#### Scenario: Long World
- **WHEN** a World holds twelve or more Stops
- **THEN** every Stop is drawn on the trail without overlap and the map scrolls vertically only

### Requirement: Node states
The system SHALL show each Stop as exactly one of locked, open, next-up, waiting, owed or completed. A completed Node Stop SHALL show its star rating. Only a Mission Stop can be waiting or owed.

#### Scenario: Next-up Node
- **WHEN** at least one open Stop is not completed
- **THEN** the first such Stop in World order is marked next-up with amber fill, a soft looping attention animation, and a "Siguiente" badge pill, and the map scrolls it into view on opening the World Map

#### Scenario: Open Node
- **WHEN** a Stop is unlocked and ready but is not the primary next-up Stop
- **THEN** it renders with a light paper surface disc and the glyph of its kind

#### Scenario: Completed Node
- **WHEN** a Node Stop is completed with 2 stars
- **THEN** it shows two filled stars and one empty star below the Stop

#### Scenario: Completed Lesson or Mission Stop
- **WHEN** a Lesson Stop is read or a Mission Stop is passed
- **THEN** it shows the completed disc with a checkmark and no stars, and a Mission passed with "keep practising" also shows that mark

#### Scenario: Waiting Mission
- **WHEN** a Mission has been started or checked in today
- **THEN** its Stop shows a waiting state (a moon glyph and a label saying when the check-in opens: "Mañana", or "A las 07:50" when the 8-hour minimum ends after midnight) instead of next-up, and is not counted as next-up

#### Scenario: Owed Mission waiting
- **WHEN** a Mission was skipped with "Saltar el día" and its check-in has not opened
- **THEN** its Stop shows the owed state (a distinct "Pendiente" mark, not a checkmark) with the label saying when the check-in opens, is not next-up, and the trail after it is drawn as open

#### Scenario: Owed Mission not counted as done
- **WHEN** a 12-Stop World has every Stop done except one Owed Mission
- **THEN** its count reads "11 de 12 paradas"

#### Scenario: Owed Mission due
- **WHEN** an Owed Mission's check-in is open
- **THEN** its Stop keeps the "Pendiente" mark and shows the badge "¿Cómo fue?", but the next-up Stop stays the first open Stop of the trail

#### Scenario: Only owed check-ins left
- **WHEN** no Stop is open except Owed Missions whose check-in is due
- **THEN** the first of them in World order is next-up with the badge "¿Cómo fue?"

#### Scenario: Check-in due
- **WHEN** a Mission's check-in is open
- **THEN** its Stop is next-up with the badge "¿Cómo fue?"

#### Scenario: Locked Node reason
- **WHEN** the user presses a locked Stop
- **THEN** the system names what is still missing (the earlier Stops of its Stretch, or the Mission that must be passed first) and does not open the Stop

### Requirement: Persistent status chips
The system SHALL keep the Streak, the Library entry, the Plus chip, the Settings entry, the Daily Stage, and Daily Barkdoku visible at the top of the World Map while the map scrolls. The Settings entry SHALL be an icon-only gear button pinned to the far top right of the Map Header on Row 1 as the final element of the right-hand icon cluster. The status chips SHALL be structured into two rows: Row 1 containing Streak on the left and an icon cluster on the right comprising Library, Games (when available), Shop (when available), and Settings; Row 2 containing the Plus chip, Daily Stage chip, and Daily Barkdoku chip rendered in a compact, single-line horizontal row that fits without wrapping on viewports down to 320 points. When today's Daily Stage has been played, the header chip SHALL display the score in compact slash notation ("{score}/1000"). All icon buttons and chips SHALL keep at least the minimum touch target (44 points) and SHALL expose their localized names to screen readers.

#### Scenario: Scrolled map
- **WHEN** the user has scrolled down the map
- **THEN** the Streak chip, the Plus chip, the Daily Stage chip and Settings remain visible

#### Scenario: Daily Stage chip
- **WHEN** today's Daily Stage has not been played
- **THEN** its chip displays the label "Paseo" with a highlighted "new" state, and after it is played shows the day's best score in compact slash format ("{score}/1000") while announcing the full score to screen readers

#### Scenario: Header order
- **WHEN** the World Map header is shown
- **THEN** Row 1 displays Streak ("X días seguidos" or "Comenzar racha") on the left and the icon button cluster on the right in order: Library (book glyph), Games (when active), Shop (when active), and Settings (gear glyph) anchored at the far right; Row 2 displays Plus, Paseo, and Guaudoku in a single horizontal row

#### Scenario: Settings as a gear
- **WHEN** the World Map header is shown
- **THEN** the Settings entry shows a gear icon with no visible text, anchored at the far top right of Row 1 as the last icon button in the header, with a face no taller than the status chips

#### Scenario: Gear stays put when chips wrap
- **WHEN** the header status chips are displayed
- **THEN** the Settings gear stays anchored at the top right of Row 1 without jumping between chips or being pushed down by wrapping chips

#### Scenario: Settings gear is accessible
- **WHEN** a screen reader focuses the gear
- **THEN** it is announced as a button named with the localized Settings label, and activating it opens Settings

#### Scenario: Row 2 fits in a single line on compact viewports
- **WHEN** the user has an active Plus subscription or trial, has completed today's Daily Stage with a score, and has solved today's Barkdoku
- **THEN** Row 2 displays the Plus chip, the Paseo score chip in slash format, and the Guaudoku solve chip in a single non-wrapping row on viewports down to 320 points wide

### Requirement: Dog on the map
The system SHALL show the user's customized Dog avatar (`BreedArt` using the Dog's `breed` and `coat`) on the map at the next-up Stop, or at the waiting Mission when there is no next-up Stop, standing on the open side of the path, and SHALL show an amber aura and Rusty Dog status while the Dog is Rusty.

#### Scenario: Dog follows progress
- **WHEN** the user completes a Stop and the next-up Stop advances
- **THEN** the customized Dog avatar is positioned beside the new next-up Stop

#### Scenario: Dog waits at a Mission
- **WHEN** every available Stop is done and a Mission is waiting
- **THEN** the Dog avatar is placed beside that Mission in a resting pose

#### Scenario: Dog reflects breed and coat
- **WHEN** the user has selected a breed and coat in onboarding or settings
- **THEN** the Dog marker on the World Map displays the matching breed silhouette and coat colors

#### Scenario: Rusty Dog on map
- **WHEN** the Dog is in the Rusty Dog state
- **THEN** the Dog marker displays an amber attention aura and announces the Rusty state in its accessibility label

### Requirement: Existing prompts keep their place
The system SHALL keep the Rusty warm-up prompt, the skipped-warm-up note and the account banner on the World Map, shown above the map and never covering a Node.

#### Scenario: Rusty prompt
- **WHEN** the Dog is Rusty and the user has not chosen yet
- **THEN** the warm-up prompt with Warm-up and Skip actions is shown above the map

#### Scenario: Account banner
- **WHEN** a non-blocking account banner exists
- **THEN** it is shown above the map without hiding the chips

### Requirement: Theory Library entry
The system SHALL keep a Library entry visible as an icon-only button in Row 1 of the Map Header, placed as the first icon in the right-hand icon cluster. It SHALL open the Theory Library, SHALL keep at least the minimum touch target (44 points), and SHALL expose the localized name "Biblioteca" to screen readers. While a Lesson is marked "for today", it SHALL show an unread dot indicator and announce the "for today" status to screen readers.

#### Scenario: Entry visible while scrolled
- **WHEN** the user has scrolled down the map
- **THEN** the Library entry remains visible

#### Scenario: Indicator
- **WHEN** a Lesson is marked "for today"
- **THEN** the Library icon button displays a visible accent dot indicator and its accessibility label announces both the Library name and "para hoy"

#### Scenario: Icon presentation
- **WHEN** the World Map header is displayed
- **THEN** the Library entry renders as a circular icon button with an ink book glyph, with no visible text label

#### Scenario: Narrow screen
- **WHEN** the status chips do not fit on one line
- **THEN** Row 1 keeps the Streak pill and the icon cluster aligned without clipping and the Library entry remains visible

#### Scenario: Back to the map
- **WHEN** the user leaves the Theory Library
- **THEN** the World Map is shown at its previous scroll position

### Requirement: Trail Scenery and thematic world decorations
The system SHALL decorate active and expanded World blocks on the World Map with Trail Scenery consisting of full-height environmental backdrops, a standardized 48px Top Landmark entrance, and thematic margin backdrops matching each World's environment, rendered behind trail nodes and connectors without obstructing touch targets, readability, or assistive technology. Each World's scenery and theme palette SHALL be chosen by the World itself, not by its position number, so renumbering Worlds never changes how a World looks.

#### Scenario: Full-height environmental background backdrops
- **WHEN** an active or expanded World block is displayed
- **THEN** it renders continuous thematic environmental backdrop layers (Basics living-room wall & rug, Home wainscoting wallpaper & flooring, Sidewalk curb & horizon, Urban cityscape skyline & street grid, Park meadow hills & treeline) spanning the container height behind the trail nodes without obstructing node discs, text labels, or dog avatar positioning

#### Scenario: Standardized Top Landmarks
- **WHEN** an active or expanded World block is displayed
- **THEN** it renders a standardized 48px Top Landmark entrance at the head of the trail (World 1 Basics: dog bed; World 2 Home: residential house; World 3 Sidewalk: suburban fence pillar; World 4 Urban: city transit shelter; World 5 Park: park pergola arbor) using the World's theme palette

#### Scenario: Basics environment decorations
- **WHEN** World 1 (Un perro es un perro) is rendered on the map
- **THEN** its Trail Scenery includes the living-room wall and rug backdrop, the dog bed Top Landmark, and home margin motifs including a sofa, a dog bed and a garden door

#### Scenario: World 1 Home environment decorations
- **WHEN** the Home & Thresholds World (now World 2) is rendered on the map
- **THEN** its Trail Scenery includes the wainscoting wallpaper and floorboard backdrop, the residential house Top Landmark, and interior margin motifs including hallway lines, warm window frames, and doormat floorboard accents

#### Scenario: World 2 Sidewalk environment decorations
- **WHEN** The Quiet Sidewalk World (now World 3) is rendered on the map
- **THEN** its Trail Scenery includes the sidewalk curb and sky horizon backdrop, the suburban fence Top Landmark, and sidewalk margin motifs including garden fences, hedges, and street lamp silhouettes

#### Scenario: World 3 Urban environment decorations
- **WHEN** the Urban Navigations World (now World 4) is rendered on the map
- **THEN** its Trail Scenery includes the layered cityscape skyline and street grid backdrop, the city transit Top Landmark, and urban margin motifs including building facades, storefront awnings, and crosswalk street elements

#### Scenario: World 4 Park environment decorations
- **WHEN** the Fast Wheels & High Arousal World (now World 5) is rendered on the map
- **THEN** its Trail Scenery includes the rolling meadow hills and treeline landscape backdrop, the park pergola Top Landmark, and park margin motifs including park trees, wooden benches, and meadow contours

#### Scenario: Renumbering keeps the look
- **WHEN** Home & Thresholds moves from World 1 to World 2
- **THEN** it keeps its wainscoting backdrop, house landmark and palette

#### Scenario: Clearance contract for interactive nodes and labels
- **WHEN** Trail Scenery is rendered behind a trail of nodes
- **THEN** margin props are anchored to middle-row gutter intervals (`index % 2 === 1`) outside the interactive zig-zag corridor and background backdrops use low-contrast fills, keeping node discs, text labels, star ratings, and the Dog avatar unobstructed

#### Scenario: Non-interactive and accessible
- **WHEN** Trail Scenery is rendered
- **THEN** all decorative illustration elements disable touch events (`pointerEvents="none"`) and are hidden from accessibility screen readers (`aria-hidden={true}`)

#### Scenario: Preview and collapsed world scenery
- **WHEN** a locked World is collapsed, its Trail Scenery is omitted; WHEN a preview World (6–9) is expanded, subtle thematic backdrop silhouettes are rendered behind its preview teaser card

### Requirement: Stop kinds are distinguishable
Each Stop SHALL show a glyph for its kind (a book for a theory Lesson, a controller for a how-to-play Lesson, a paw for a Node, a flag for a Mission). Its accessibility label SHALL name the kind and title, so kind is never shown by icon or colour alone.

#### Scenario: Screen reader on a Stop
- **WHEN** a screen reader focuses a Mission Stop
- **THEN** it announces "Misión" with the Mission title and its state

### Requirement: Stretch boundaries
The trail SHALL mark the end of each Stretch at its Mission Stop with a flag and a "Tramo N" label. A user SHALL be able to tell how much of the current Stretch is left.

#### Scenario: Current Stretch
- **WHEN** the user is in the second Stretch of a World
- **THEN** the map shows "Tramo 2" at its Mission and the Stops of that Stretch between the previous flag and this one

### Requirement: Opening a Stop
Pressing an available Stop SHALL open it by kind: a Lesson Stop opens the Lesson screen, a Node Stop starts the Node, and a Mission Stop opens its brief or check-in. Finishing it SHALL return to the World Map at the same scroll position.

#### Scenario: Lesson Stop
- **WHEN** the user presses an open Lesson Stop and reaches "Done"
- **THEN** the Lesson is marked read, the user returns to the World Map and the next Stop becomes next-up

### Requirement: Diary entry
The Streak chip at the top of the World Map SHALL open the Diary. The system SHALL NOT show a separate Diary chip or any other "Diario" button in the Map Header. The Streak chip's accessible label SHALL say that it opens the Diary.

#### Scenario: Open from the Streak chip
- **WHEN** the user taps the Streak chip, whether or not a Streak is running
- **THEN** the Diary opens over the map

#### Scenario: No Diario chip
- **WHEN** the World Map header is shown
- **THEN** no chip labelled "Diario" is present, and the Streak chip is the only header entry that opens the Diary

#### Scenario: Entry visible while scrolled
- **WHEN** the user has scrolled down the map
- **THEN** the Streak chip remains visible and still opens the Diary

#### Scenario: Screen reader
- **WHEN** a screen reader focuses the Streak chip
- **THEN** it announces the Streak and the Diary

### Requirement: Day Skip on the waiting Mission screen
The waiting screen of a Mission that can be skipped SHALL show a secondary "Saltar el día" action below the wait message, with the Plus badge. For a free user it SHALL open the paywall. For a Plus member it SHALL apply the skip, return to the World Map and scroll to the new next-up Stop.

#### Scenario: Plus member skips
- **WHEN** a Plus member taps "Saltar el día" on a waiting Mission
- **THEN** the World Map shows the Mission as owed and the first Stop of the next Stretch as next-up

#### Scenario: Accessibility
- **WHEN** a screen reader focuses the action
- **THEN** it announces "Saltar el día" and that it is part of LeadMate Plus

### Requirement: Owed Missions panel
While a World has Owed Missions, its region on the World Map SHALL show a "Cerrar el mundo" panel at its end, listing each Owed Mission with its title and either when its check-in opens or "¿Cómo fue?" when it is due. Tapping an item SHALL open that Mission. The panel SHALL disappear once no Mission of the World is owed.

#### Scenario: Panel lists debts
- **WHEN** World 1 has two Owed Missions, one due and one opening tomorrow
- **THEN** the panel lists both, the first with "¿Cómo fue?" and the second with "Mañana"

#### Scenario: Unlock banner names owed Missions
- **WHEN** the next World is locked only because Missions of the World before it are owed
- **THEN** its unlock banner says the Missions still to close instead of naming a final Stop

#### Scenario: Panel cleared
- **WHEN** the user passes the World's last Owed Mission
- **THEN** the panel is no longer shown

### Requirement: Daily Barkdoku chip
The World Map top bar SHALL offer a Daily Barkdoku chip, labelled "Guaudoku" in Spanish, that opens today's date-seeded, timed board. Before today's first solve the chip SHALL show a highlighted "new" state; after, it SHALL show today's Daily Solve Time and the Target Time, marked when the Daily Solve Time is within the target.

#### Scenario: Not yet solved today
- **WHEN** the user has not solved today's Daily Barkdoku
- **THEN** the chip shows a highlighted "new" state

#### Scenario: Solved within target
- **WHEN** today's Daily Solve Time is 1:42 on a board with a 2:00 target
- **THEN** the chip shows `1:42 / 2:00` with a "target met" mark

#### Scenario: Practice leaves the chip alone
- **WHEN** the user solves today's board again in practice, faster than the first solve
- **THEN** the chip still shows the first solve's time

#### Scenario: New day
- **WHEN** the date changes after a solved day
- **THEN** the chip returns to the "new" state for the new day's board

### Requirement: Completed Worlds collapse
The system SHALL show an unlocked Completed World as a compact header row with a completed mark, its title, its Stop count and topic summary, and no trail, Stops or Trail Scenery. Tapping the header SHALL toggle its full trail inline. Completed Worlds SHALL start collapsed in each app session, and a toggle SHALL hold for the rest of the session.

#### Scenario: Completed World collapsed by default
- **WHEN** the World Map opens in a new app session and World 1 has all 8 of its Stops done and no Owed Mission
- **THEN** World 1 is a single header row showing its title, "8 de 8 paradas", its topic summary and a completed mark, with no Stops and no Trail Scenery drawn

#### Scenario: Tapping the name expands
- **WHEN** the user taps the header of a collapsed Completed World
- **THEN** its full trail is shown inline with its Stops, star ratings and Trail Scenery, and its completed Stops can be opened as before

#### Scenario: Tapping the name again collapses
- **WHEN** the user taps the header of an expanded Completed World
- **THEN** it returns to the compact header row

#### Scenario: Choice kept while visiting a Stop
- **WHEN** the user expands a Completed World, opens one of its Stops and returns to the World Map
- **THEN** that World is still expanded and the map is at the same scroll position

#### Scenario: New session collapses again
- **WHEN** the user expanded a Completed World and later relaunches the app
- **THEN** that World is collapsed again on the World Map

#### Scenario: World finished during the session
- **WHEN** the user completes the last Stop of a World and returns to the World Map
- **THEN** that World is shown collapsed and the map scrolls to the new next-up Stop

#### Scenario: Owed Mission keeps the World open
- **WHEN** every Stop of a World is done except one Owed Mission
- **THEN** the World is not collapsed and its "Cerrar el mundo" panel is shown

#### Scenario: Completed Plus World after Plus lapses
- **WHEN** a Plus World is a Completed World and the user's Plus membership has ended
- **THEN** it is shown as a locked World, not with the completed row

#### Scenario: In-progress World not collapsible
- **WHEN** the user taps the header of the World holding the next-up Stop
- **THEN** the World stays expanded

#### Scenario: Screen reader on a collapsed World
- **WHEN** a screen reader focuses the header of a Completed World
- **THEN** it is announced as a button with the World title, that the World is completed, and whether activating it shows or hides its Stops

### Requirement: Plus chip lifecycle states
The Plus chip in the Map Header SHALL adapt its appearance and behavior to the user's trial status. For an unstarted trial, it SHALL display "Plus" with "Gratis" and open the paywall with bypass. During an active trial, it SHALL display "Plus" with the remaining days ("X d") in a compact format and open the trial status modal. For an expired trial, it SHALL display "Pasar a Plus" and open the conversion screen. For an active subscription, it SHALL display "Plus" with "Activo" in a quiet, unhighlighted compact surface that does not visually dominate the daily activity chips, and open the membership status modal.

#### Scenario: Free user sees trial offer chip
- **WHEN** the user has not started the trial
- **THEN** the Plus chip displays "Plus" with "Gratis", and tapping it opens the paywall screen

#### Scenario: Active trial user sees remaining days
- **WHEN** the user is 3 days into their 7-day trial
- **THEN** the Plus chip displays "Plus · 4 d" in a compact chip, and tapping it opens the trial status modal

#### Scenario: Expired trial user sees upgrade prompt
- **WHEN** the user's 7-day trial has expired
- **THEN** the Plus chip displays "Pasar a Plus", and tapping it opens the conversion screen

#### Scenario: Subscribed user sees active membership chip
- **WHEN** the user has an active Plus subscription
- **THEN** the Plus chip displays "Plus · Activo" in a quiet, unhighlighted compact chip, and tapping it opens the trial status modal

### Requirement: Active trial status modal
The system SHALL provide a modal sheet when tapping the active Plus chip that recaps the user's active LeadMate Plus benefits (unlocked technique videos, unlimited Day Skips, upcoming Plus Worlds) and remaining trial days, dismissed via a single button without leaving the World Map. The modal sheet SHALL be rendered anchored to the viewport rather than inside the scroll container, remaining visible and centered on the user's current screen without requiring vertical scrolling.

#### Scenario: Inspecting active trial benefits
- **WHEN** an active trial user taps the Plus chip on the World Map
- **THEN** the trial status modal opens displaying active perks and remaining trial duration

#### Scenario: Viewport visibility without scrolling
- **WHEN** the user opens the trial status modal from any scroll position on the World Map
- **THEN** the modal sheet is centered in the current viewport above the map and header without scrolling

#### Scenario: Dismissing trial modal
- **WHEN** the user taps "Entendido" in the trial status modal
- **THEN** the modal closes and the user remains on the World Map at their current scroll position

### Requirement: Map follows the personal plan
Inside each World the World Map SHALL order the Stretches for the Dog by the personal plan: the Stretches the plan names come first, in plan order, after any Stretch the user has already started, and the others keep trail order. The first unlocked, not yet completed Stop of the first open plan Stretch SHALL be next-up and carry a "Start here" mark, falling back to trail order when the plan is empty or has nothing open. The plan SHALL NOT change which Worlds are locked or how they unlock, nor the Stops inside a Stretch; the existing gate that a Stretch opens when the Mission of the Stretch before it is passed stays, applied to the Dog's order.

#### Scenario: Plan sets next-up
- **WHEN** the plan's first item is the "En casa se descansa" Stretch and nothing is completed
- **THEN** that Stretch is the first of its World for the Dog, its first Stop shows "Start here" and is next-up

#### Scenario: Started Stretch keeps its place
- **WHEN** the user has already read a Lesson of a Stretch the plan does not name first
- **THEN** that Stretch stays ahead of the plan's Stretches in its World

#### Scenario: Locked item skipped
- **WHEN** a plan item lies in a locked World
- **THEN** it is not next-up and the next open plan item is used

#### Scenario: No plan
- **WHEN** the Dog has no plan
- **THEN** next-up is the first open Stop in trail order

### Requirement: Home Behaviours section
The World Map SHALL show a Home Behaviours section with one Stretch per Home Behaviour. A Stretch whose Concern level is 0 SHALL be collapsed to a header row reading that it is not a Concern for the Dog, SHALL stay tappable to expand and play, and SHALL offer a "this is a concern now" action that sets the level to 1. Nothing SHALL be hidden. A Stretch without content SHALL appear as a "coming soon" placeholder.

#### Scenario: Not a concern
- **WHEN** barking at home is level 0
- **THEN** its Stretch is a collapsed header row marked not a concern for the Dog

#### Scenario: Expanded anyway
- **WHEN** the user taps a collapsed header
- **THEN** the Stretch expands and its answers are unchanged

#### Scenario: Becomes a concern
- **WHEN** the user chooses "this is a concern now"
- **THEN** the level is 1 and the Stretch is shown as a Concern

#### Scenario: No content yet
- **WHEN** a Home Behaviour has no Lesson
- **THEN** its Stretch is a "coming soon" placeholder

### Requirement: Home Behaviours never gate progress
A Home Behaviour Stretch that is not a Concern SHALL be excluded from completion, unlocks and progress counts. One that is a Concern SHALL count toward its own progress only and SHALL NOT gate any World.

#### Scenario: Never blocks
- **WHEN** a user has Home Behaviour Stretches not done
- **THEN** no World stays locked because of them and World completion ignores them

### Requirement: Coming-soon Worlds show a state for the user's membership
A Coming-soon World (a Plus World with no Stops yet) SHALL, when expanded, show a card that depends on whether the user has LeadMate Plus. A free user SHALL see the Plus teaser and a button that opens the paywall. A Plus user, on trial or subscribed, SHALL see a "Próximamente" card with a short description of what the World will teach and its planned walk count, and SHALL NOT see Plus-purchase wording or a paywall button. The card SHALL use the same membership check as the rest of the map, so it changes without leaving the map when the trial starts or ends.

#### Scenario: Free user opens a Coming-soon World
- **WHEN** a free user expands World 8
- **THEN** the card shows the Plus teaser and a button that opens the paywall

#### Scenario: Trial user opens a Coming-soon World
- **WHEN** a user with an active trial expands World 8
- **THEN** the card shows "Próximamente", what the World will teach and "4 paseos planificados", and no paywall button

#### Scenario: Plus user before finishing the World before
- **WHEN** a Plus user who has not completed World 7 expands World 8
- **THEN** the unlock banner "Termina «…» en el Mundo 7 para abrir este mundo" still shows above the "Próximamente" card, with no paywall button

#### Scenario: Subscriber opens a Coming-soon World
- **WHEN** a subscribed user expands World 9
- **THEN** the card shows "Próximamente" and what that World will teach, with no paywall wording

#### Scenario: Trial starts with a Coming-soon World open
- **WHEN** a free user starts the trial from the paywall and returns to the map with a Coming-soon World expanded
- **THEN** that World's card now shows the "Próximamente" state

#### Scenario: Trial ends with a Coming-soon World open
- **WHEN** the trial ends while a Coming-soon World is expanded
- **THEN** its card changes to the Plus teaser with the paywall button

#### Scenario: World 7 is no longer Coming-soon
- **WHEN** a Plus user who has completed World 6 expands World 7
- **THEN** it shows its trail of Stretches and Stops, not a "Próximamente" card

### Requirement: Coming-soon Worlds promise without blocking
Coming-soon Worlds SHALL NOT have Stops, SHALL NOT be the Next-up target, and SHALL NOT affect whether all Worlds are complete. A Plus user who has finished every playable World SHALL see the map as complete while the Coming-soon Worlds remain "Próximamente".

#### Scenario: All playable Worlds finished
- **WHEN** a Plus user has completed every playable World
- **THEN** the map shows the all-done message and the Coming-soon Worlds stay "Próximamente"

### Requirement: More-coming card at the end of the map
After the last World, the map SHALL show a "Más próximamente" card listing the training scenarios planned after Worlds 8–9. A free user SHALL also see the Plus disclaimer and a button that opens the paywall. A Plus user SHALL see the list only. The card SHALL be informational and SHALL NOT open any Stop.

#### Scenario: Free user reaches the end of the map
- **WHEN** a free user scrolls past the last World
- **THEN** the card lists the upcoming scenarios, shows the Plus disclaimer and a paywall button

#### Scenario: Plus user reaches the end of the map
- **WHEN** a Plus user scrolls past the last World
- **THEN** the card lists the upcoming scenarios and shows no paywall button

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the card
- **THEN** it reads the heading and each scenario as text, and the paywall button, when present, is labelled

### Requirement: World 2 shows two sections
The World Map SHALL draw World 2 as one World with two titled sections in trail order: "Para tu perro", holding the Home Stretches of the Dog's declared Concerns, and "Más cosas de casa", holding the fixed threshold Stretches (Harness Ritual, Doorbell Mat, Poste practice). A section with no Stretches SHALL NOT be shown, with its title. Sections SHALL be presentation only.

#### Scenario: Dog with Concerns
- **WHEN** the Dog has barking at home as a Concern and World 2 is open
- **THEN** World 2 shows "Para tu perro" with the barking Home Stretch, followed by "Más cosas de casa" with harness, doorbell and poste

#### Scenario: No declared Home Stretch
- **WHEN** the Dog has no Home Stretch in World 2
- **THEN** "Para tu perro" and its title are not shown and World 2 shows its threshold Stretches under "Más cosas de casa"

#### Scenario: Still one World
- **WHEN** World 2 is shown with both sections
- **THEN** it has one title, one Stop count ("X de Y paradas"), one progress bar and one unlock requirement, and its World number and the Worlds around it are unchanged

#### Scenario: Sections do not change progress
- **WHEN** a Dog completes or skips Stops in either section
- **THEN** locks, next-up, Owed Missions, completion of World 2 and the unlock of World 3 follow the same rules as without sections

#### Scenario: Started threshold Stretch
- **WHEN** the Dog has started a threshold Stretch and also has a declared Home Stretch it has not started
- **THEN** the threshold Stretch still appears under "Más cosas de casa", after the Home Stretch

#### Scenario: Stretch flags and scrolling
- **WHEN** World 2 is shown with sections
- **THEN** each Mission still carries its "Tramo N" flag numbered across the whole World, the section titles do not overlap any Stop, and the map still scrolls to the next-up Stop

### Requirement: A World with more Stretches coming says so
A playable World whose pack still lists planned Stops beyond those it has SHALL show a short note after its last Stretch saying more Stretches are coming. The note SHALL be informational, SHALL NOT open any Stop, and SHALL NOT affect completion or the next World's unlock.

#### Scenario: World 6 with one Stretch
- **WHEN** a Plus user expands World 6 with only the unpredictable walks Stretch
- **THEN** a note after the Stretch says more Stretches are coming, and passing its Mission completes the World

#### Scenario: Note disappears
- **WHEN** a World holds every planned Stretch
- **THEN** no note shows

### Requirement: Games entry in the Map Header
The system SHALL show an icon-only Games chip in Row 1 of the Map Header, positioned in the right-hand icon cluster between the Library book icon and the Shop basket (or Settings gear when Shop is absent), while the active Content Pack contains at least one Dog Game. It SHALL open the Games screen, SHALL keep at least the minimum touch target (44 points) and SHALL expose the localized name "Juegos" to screen readers. It SHALL NOT alter the far top-right position of the Settings gear.

#### Scenario: Games chip beside Settings and Shop
- **WHEN** the active pack has games and a shop
- **THEN** Row 1 shows the icon buttons in order: Library book icon, Games controller icon, Shop basket icon, and Settings gear icon anchored at the far top right

#### Scenario: Games chip opens the screen
- **WHEN** the user taps the Games chip
- **THEN** the Games screen opens over the World Map and closing it returns to the same map position

#### Scenario: No games
- **WHEN** the pack has no games
- **THEN** the Games chip is not shown and the remaining icon buttons keep their relative order with Settings at the far right

#### Scenario: Narrow screen
- **WHEN** the header is shown at 320 points wide
- **THEN** the icon buttons stay on Row 1 without pushing the Streak chip off the row

# world-progression Specification
- **Feature Map Section:** `world-progression`
- **Personas:** @persona:first-time-owner


## Purpose
Defines the four-world progression map, environment boundary collision, multi-cue pedagogical ramp, and World-specific mechanic unlocks.

## Requirements

### Requirement: World 1 — Dog Basics
World 1 SHALL take place indoors at home and teach how to live with a dog as a dog through three universal foundational Stretches, using theory Lessons, static choose-the-action Minigames and home Missions. World 1 SHALL have no analog walking and no leash simulation. It SHALL be free and SHALL always be unlocked.

#### Scenario: Static home Minigame
- **WHEN** the user plays a World 1 Node
- **THEN** it runs as a static choose-the-action Minigame in an indoor home scene, without joystick walking

#### Scenario: Always open
- **WHEN** a new user opens the World Map
- **THEN** World 1 is unlocked and every later World is locked

#### Scenario: Lightweight foundation
- **WHEN** World 1 is completed
- **THEN** it completes after its three core Stretches regardless of the Dog's declared Concerns, unlocking World 2

### Requirement: World 2 — Home & Thresholds
World 2 SHALL take place in the home and threshold environment (hallways, doorways, elevators). For Dogs with declared Home Concerns, World 2 SHALL open with those personalized Home Stretches, followed by threshold impulse control Stretches: the Harness Ritual, Doorbell Mat, and Poste practice. World 2 SHALL have no analog walking, SHALL remain free-tier, and SHALL be unlocked by completing World 1.

#### Scenario: Static indoor minigame
- **WHEN** the user plays a World 2 Node
- **THEN** the simulation runs as a static minigame within an indoor boundary set without analog joystick walking

#### Scenario: First Minigames are decisions
- **WHEN** the user plays the Harness Ritual or the Doorbell Mat
- **THEN** they choose between several action buttons according to what the Dog shows, instead of pressing one button at a timed moment or holding one button

#### Scenario: Plan orders the threshold Stretches
- **WHEN** the Personal Plan names the Poste practice before the Harness Ritual
- **THEN** after the Dog's Home Stretches World 2 runs the Poste practice before the Harness Ritual; Stretches the plan does not name follow in trail order

#### Scenario: Unlocked by the Basics World
- **WHEN** World 1 is not complete
- **THEN** World 2 is locked

#### Scenario: Free tier access
- **WHEN** a user without a LeadMate Plus subscription completes World 1
- **THEN** World 2 unlocks without requiring a paid subscription

### Requirement: World 3 — The Quiet Sidewalk
World 3 SHALL introduce 2.5D isometric walking along outdoor suburban sidewalks, maintaining the leash in a Slack "U" shape, blind corners, the Poste technique, and the contextual Go Sniff reward.

#### Scenario: Analog walking introduced
- **WHEN** the user starts World 3
- **THEN** the interactive simulation step uses 2.5D joystick walking, Poste stops, and contextual Go Sniff

### Requirement: World 4 — Urban Navigations & Multi-Cue Progression
World 4 SHALL introduce fast-moving distractors (scooters at 4.5 m/s), parked cars as visual shields to break line of sight, and ground food temptations requiring the "Leave It" cue.
1. The introductory food Node SHALL isolate the "Leave It" Cue button on the HUD.
2. Subsequent mixed-distractor Nodes SHALL display both "Let's Go" and "Leave It" Cue buttons with distinct icons, requiring the user to choose the matching cue for the distractor type.

#### Scenario: Visual shield breaks line of sight
- **WHEN** the Handler positions a parked car or wall between the Dog and a Distractor
- **THEN** the line of sight is broken, halting Distractor Arousal accumulation

#### Scenario: Cue matching on ground food
- **WHEN** the Dog fixates on ground food in World 4 and the user presses "Leave It"
- **THEN** the Dog disengages cleanly and Arousal drops

### Requirement: World 5 — Fast Wheels & High Arousal
World 5 SHALL take place in open parks with sudden velocity triggers (e.g. running joggers) and a 3-meter leash with its own physics and Slack margins.

#### Scenario: 3-meter leash
- **WHEN** a World 5 Stage begins
- **THEN** the maximum leash length is set to 3.0 meters and tension ratios adapt accordingly

### Requirement: Waypoint corridors and solid boundary walls
Scenarios SHALL define routes using ordered waypoint corridors (`waypoints: Vec2[]`) and solid boundary walls (`walls: Wall[]`) that constrain movement, support indoor partitions and outdoor streetscapes, and occlude line of sight.

#### Scenario: Wall prevents movement
- **WHEN** the Handler or Dog attempts to move into a boundary wall
- **THEN** movement is blocked along the wall surface normal

#### Scenario: Leash wraps around wall corners
- **WHEN** a wall corner vertex intersects the direct line between Handler and Dog
- **THEN** the leash wraps around the corner vertex to determine effective tension and pathing

### Requirement: Sequential World unlocking
The system SHALL organize Stops into sequential Worlds (`WorldDef`), unlocking each World only when all required Stops of the preceding World have been completed (every Lesson Stop read, every Node Stop completed and every Mission Stop passed), and distinguishing free progression worlds from premium LeadMate Plus worlds.

#### Scenario: Locked World
- **WHEN** the user has not completed all required Stops in World 1
- **THEN** World 2 remains locked

#### Scenario: Last Mission opens the next World
- **WHEN** the user has completed every Lesson and Node Stop of World 2 but its last Mission is still waiting
- **THEN** World 3 remains locked until that Mission is passed

#### Scenario: Plus World gating
- **WHEN** a World is designated as a LeadMate Plus world and the user has not unlocked Plus
- **THEN** the World remains locked and indicates it requires a LeadMate Plus membership

### Requirement: Scenery set and minimum density
Every scenario SHALL declare its scenery set matching its environment theme, and SHALL satisfy an automated density check of at least 1 prop per 5 meters of route distance (with a minimum of 8 props per walking scenario).

#### Scenario: Scenery density enforced
- **WHEN** a scenario configuration is validated
- **THEN** it contains at least 1 prop per 5 meters of corridor length and no fewer than 8 total props

### Requirement: Extended Curriculum and World Topics
The system SHALL support extended curriculum worlds with topic metadata and node counts to preview advanced canine training stages, including park recall, cafe manners, hiking trails, urban crowds, and cooperative care.

#### Scenario: Extended worlds defined
- **WHEN** the progression system loads world definitions
- **THEN** it includes preview worlds beyond the core initial worlds, each with a title, world number, topic summary, tier, preview flag, and planned node count

#### Scenario: World topic metadata available
- **WHEN** a World is queried for map presentation
- **THEN** it provides a localized topic summary describing the skills trained in that World (e.g. "puertas, timbre, escaleras")

### Requirement: Worlds are trails of Stops
A playable World SHALL be an ordered list of Stretches. Each Stretch SHALL train exactly one technique and SHALL be an ordered list of Stops ending with exactly one Mission Stop. A Stop is a Lesson Stop (one Lesson), a Node Stop (one Node) or a Mission Stop (one Mission). A Lesson or Node SHALL appear at most once across all trails.

#### Scenario: Stretch ends in a Mission
- **WHEN** World definitions are validated
- **THEN** every Stretch has exactly one Mission Stop and it is the Stretch's last Stop

#### Scenario: One technique per Stretch
- **WHEN** World definitions are validated
- **THEN** every Node Stop in a Stretch trains the same technique as that Stretch's Mission

#### Scenario: Unique placement
- **WHEN** a Lesson or Node is referenced by two Stops
- **THEN** validation fails

### Requirement: Theory and how-to-play precede the Node that uses them
Each Node Stop that trains a new technique SHALL follow a theory Lesson Stop for that technique in the same Stretch. The first Node Stop that uses a simulator control not used before on the trail SHALL also follow a how-to-play Lesson Stop for that control.

#### Scenario: First walking Node
- **WHEN** the trail reaches the first Stage of World 3
- **THEN** it is preceded, in order, by a theory Lesson Stop and a how-to-play Lesson Stop that covers the joystick, the leash and the Poste

#### Scenario: First action buttons
- **WHEN** the trail reaches the first Node Stop of World 1
- **THEN** it is preceded by a how-to-play Lesson Stop that covers tapping an action button according to what the Dog shows

#### Scenario: Known controls
- **WHEN** a later Stage uses only controls already covered
- **THEN** no how-to-play Lesson Stop is required before it

### Requirement: Stop availability
Within an unlocked World, a Stop SHALL be available when every Stop before it in its Stretch is done and every earlier Mission in the World is passed. A Node Stop SHALL also need its Node's own prerequisites. A completed Stop SHALL stay replayable.

#### Scenario: In order within a Stretch
- **WHEN** the theory Lesson that opens a Stretch is unread
- **THEN** the Node Stop after it is locked and names that Lesson as missing

#### Scenario: Replay
- **WHEN** a Node Stop is completed
- **THEN** it can be played again at any time, and replaying it does not change Mission state

### Requirement: Restructured playable Worlds
Worlds 2 to 5 SHALL be built as trails of Stretches, one Stretch per technique, so each World has at least two Stretches. World 6 MAY hold a single Stretch until its remaining Stretches ship. World 1 SHALL be built as a trail of Stretches from the start. Each Stretch SHALL take about 10 to 15 minutes in the app.

#### Scenario: World 1 trail
- **WHEN** World 1 is loaded
- **THEN** it holds three Stretches, "Tu perro es un perro", "En casa se descansa" and "Primero, calma", in that order, each ending in a Mission

#### Scenario: World 2 trail
- **WHEN** World 2 is loaded
- **THEN** it holds three Stretches, for the harness ritual, the doorbell mat and the Poste, in that order, each ending in a Mission

#### Scenario: World 3 trail
- **WHEN** World 3 is loaded
- **THEN** the walk with distractions, the blind corner and the slack "U" leash each have their own Stretch and Mission

#### Scenario: World 6 trail
- **WHEN** World 6 is loaded
- **THEN** it holds the unpredictable walks Stretch, ending in a Mission, and further Stretches are added in later content updates

#### Scenario: Preview Worlds untouched
- **WHEN** Preview Worlds 7 to 9 are loaded
- **THEN** they keep their planned Stop count and stay unplayable

### Requirement: A World can grow after it is completed
When Stretches are added to a World, ahead of or after existing ones, or Stops are added to a Stretch, the World SHALL keep the progress already made, SHALL keep every Stop the user could already reach available even if a newly added earlier Mission is not passed, SHALL open the new Stretches or Stops, and SHALL leave the World it unlocked unlocked.

#### Scenario: New Stretch ships
- **WHEN** a user completed World 6 with one Stretch and a later content update adds a second
- **THEN** World 6 shows the new Stretch as open, the done Stops stay done, and World 7 does not lock again

#### Scenario: Not yet completed
- **WHEN** a user is part-way through World 6 when a Stretch is added after the existing ones
- **THEN** their position is kept and the new Stretch comes after the existing ones

#### Scenario: Stretch inserted ahead of one in progress
- **WHEN** a user is part-way through the "Unpredictable walks" Stretch and an update inserts "Let them sniff" before it
- **THEN** the Stops they could already reach stay available, "Let them sniff" is open to play, and its unpassed Mission does not lock "Unpredictable walks"

#### Scenario: New user after the insertion
- **WHEN** a user reaches World 6 for the first time after the update
- **THEN** "Unpredictable walks" opens only after the "Let them sniff" Mission is passed, as for any Stretch

#### Scenario: Stops added to a finished Stretch
- **WHEN** a user passed the "Unpredictable walks" Mission and an update adds the keep-it-fresh Node before that Mission
- **THEN** the new Node shows as open and playable, the Mission stays passed, and World 6 stays complete

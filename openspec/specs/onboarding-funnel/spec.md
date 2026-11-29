# onboarding-funnel Specification
- **Feature Map Section:** `onboarding-funnel`
- **Personas:** @persona:first-time-owner


## Purpose
Defines the first-run experience: a welcome, a taste of the problem on the real simulation, then a short Diagnostic and a personalized Walk Plan, and only after the first Stage a registration prompt and the soft paywall.

## Requirements

### Requirement: Funnel order
The system SHALL show the splash first, which for a new user stays up as the welcome screen, and then present the funnel in this order: the welcome screen, the language question, the Dog's name and look, the main concerns question, the taste briefing, the taste Stage with its payoff, Dog setup (Equipment, weights, age and sex, Trigger Profile and concern questionnaire), the Diagnostic, the diagnostic card and personal plan, the training method and ecosystem overview, the introductory Theory Primer and Checkpoint, the guided first Stage walk, the Debrief, the registration prompt, and the soft paywall.

#### Scenario: First run
- **WHEN** a user opens the app for the first time
- **THEN** the splash gives way to the welcome actions on the same screen and requires no email or password

#### Scenario: Language question precedes dog setup
- **WHEN** a new user advances from the welcome screen
- **THEN** the language question is displayed before the Dog's name and look screen

#### Scenario: Play before questions
- **WHEN** a new user moves through the funnel
- **THEN** the taste briefing and Stage are shown before any Dog setup question other than the main concern

#### Scenario: Step sequence
- **WHEN** a new user advances through onboarding
- **THEN** the method and ecosystem overview appears immediately following the diagnostic card and Personal Plan, before the guided first Stage

#### Scenario: Paywall precedes the first Stage
- **WHEN** the user finishes the guided first Stage and the registration prompt
- **THEN** the soft paywall is shown, and no paywall is shown before the first Stage

#### Scenario: Registration returns to the paywall
- **WHEN** the user creates an account from the registration prompt after the first Stage
- **THEN** the user lands on the soft paywall, not the World Map

#### Scenario: After the funnel
- **WHEN** the registration prompt and the soft paywall are done or skipped
- **THEN** the user lands on the World Map

#### Scenario: Main concerns asked once
- **WHEN** the user picks up to three concerns on the main concerns question
- **THEN** the picks are saved in order, shown preselected in Dog setup, and not asked again

#### Scenario: Limit of three
- **WHEN** three concerns are picked
- **THEN** a fourth cannot be added until one is unpicked

### Requirement: Resumable funnel
The system SHALL persist the current onboarding step and the answers entered so far after each step, SHALL resume at the last completed step after the app is closed, and SHALL mark the funnel complete once the paywall step has been passed, and SHALL persist the paywall step before the registration prompt opens. A progress reset SHALL restore the first-run step and clear the Dog's name and coat so the funnel runs again from the welcome screen.

#### Scenario: App killed mid-setup
- **WHEN** the app is closed after the weights step and reopened
- **THEN** the funnel resumes at the next step with earlier answers kept

#### Scenario: Returning user
- **WHEN** a user who passed the paywall screen reopens the app
- **THEN** the system does not show setup again

#### Scenario: After a reset
- **WHEN** the user resets progress
- **THEN** the funnel starts again at the welcome screen with no earlier answers, and the Dog's name and coat are cleared

#### Scenario: User already in the old funnel
- **WHEN** a user who was at Dog setup or any later funnel step before the update reopens the app
- **THEN** the welcome, name and look and taste screens are not shown and the funnel resumes at that step

#### Scenario: Closed during the taste
- **WHEN** the app is closed during the taste Stage
- **THEN** reopening it shows the taste Stage again from its start

### Requirement: Deferred, skippable registration
The system SHALL allow a new user to finish Dog setup and the first Stage without an account, SHALL offer email/password registration after the first Stage, and SHALL allow "Not now", leaving the app fully playable with local data only.

#### Scenario: Registration after first Stage
- **WHEN** the user completes the first Stage
- **THEN** the system offers registration

#### Scenario: Skipping registration
- **WHEN** the user chooses "Not now"
- **THEN** the system continues without an account and without limiting play

#### Scenario: Reminders
- **WHEN** an unregistered user completes their third Stage, or reaches a Streak of 3 days
- **THEN** the system shows a non-blocking registration reminder, at most once per day

### Requirement: Diagnostic
The system SHALL run the Diagnostic as a 15-second Minigame played on a scene of the Dog, SHALL show the Dog turning to look at the user as the signal and a Marker button as the input, SHALL show progress as a row of paws and the time left, SHALL record the user's reaction latency, and SHALL use it only to seed the Dog's starting reconnection latency once. The Diagnostic SHALL NOT be a Stage.

#### Scenario: Latency captured
- **WHEN** the user finishes the Diagnostic
- **THEN** a reaction latency value is recorded and seeds the Dog's reconnection latency

#### Scenario: No later effect
- **WHEN** the Diagnostic is replayed after onboarding
- **THEN** the Dog's Learning Attributes are unchanged

#### Scenario: Signal is the Dog's look
- **WHEN** the Diagnostic signal fires
- **THEN** the Dog on the scene shows ears up and a fixed gaze and the caption names it, and the Marker button accepts the tap

#### Scenario: Tapping before the signal
- **WHEN** the user presses the Marker button while the Dog is not looking
- **THEN** no latency is recorded for that press and the Dog stays as it was

### Requirement: Diagnostic card and Walk Plan
The system SHALL display a diagnostic card based on the recorded reaction latency and SHALL generate the personal plan before the guided first Stage, using the concern profile, age band and the latency band.

#### Scenario: Card and plan before paywall
- **WHEN** the user finishes the Diagnostic
- **THEN** the system shows the diagnostic card and the personal plan with a reason per item
- **AND** only then the guided first Stage, with the soft paywall coming after it

#### Scenario: Plan follows answers
- **WHEN** the user finishes setup with biting the owner as main concern
- **THEN** the first plan item is an at-home Stretch

### Requirement: Soft paywall stub
The system SHALL present a 7-day trial soft paywall after the guided first Stage and the registration prompt, with a close control, the mascot, a "7 days free" pill, three benefit rows, a line saying the basics stay free, a "Start trial" button and a "Maybe later" button. It SHALL let both buttons and the close control continue to the World Map, SHALL record only a local `trialStartedAt` on "Start trial", and SHALL NOT check any entitlement or gate any content. The benefit rows SHALL NOT promise anything the app does not have, and the screen SHALL NOT show a price or billing terms until billing exists.

#### Scenario: Either button continues
- **WHEN** the user presses "Maybe later"
- **THEN** the user lands on the World Map and no content is locked

#### Scenario: Close continues like "Maybe later"
- **WHEN** the user presses the close control
- **THEN** the user lands on the World Map, `trialStartedAt` is not recorded and no content is locked

#### Scenario: Trial start recorded
- **WHEN** the user presses "Start trial"
- **THEN** `trialStartedAt` is recorded and the user lands on the World Map

#### Scenario: Reads on a small screen
- **WHEN** the paywall is shown on a 360 by 640 point screen with large text
- **THEN** the buttons stay reachable by scrolling and no text is clipped

### Requirement: Equipment choice in setup
The Dog setup SHALL include choosing a flat collar or a Y-harness, shown as two illustrated cards each with a one-line note on how the pull is felt, the selected card marked with a check.

#### Scenario: Equipment chosen
- **WHEN** the user completes Dog setup
- **THEN** an Equipment choice has been recorded

#### Scenario: Selection is not colour only
- **WHEN** one card is selected
- **THEN** it shows a check mark and a changed fill, not a colour change alone

### Requirement: Trigger Profile questionnaire
The Dog setup SHALL ask which of the Distractor kinds the simulation supports make the Dog react, as selectable chips, and SHALL ask for each selected kind how strongly the Dog reacts with three steps (a little, often, a lot) mapping to Trigger Profile levels 1 to 3. A kind left unselected SHALL map to level 0. It SHALL save the result as the Dog's Trigger Profile and SHALL NOT ask about kinds the simulation does not support.

#### Scenario: Answers become levels
- **WHEN** the user selects bicycles and sets "a lot", and leaves children unselected
- **THEN** the Trigger Profile holds level 3 for bicycles and level 0 for children

#### Scenario: Default intensity
- **WHEN** the user selects a chip without touching its intensity
- **THEN** that kind is saved at level 2 ("often")

#### Scenario: Deselecting resets
- **WHEN** the user deselects a selected chip
- **THEN** that kind returns to level 0

#### Scenario: Revisable later
- **WHEN** the user later edits the profile in settings
- **THEN** the edited levels are used by the next Stage

#### Scenario: Existing profile shown
- **WHEN** the questionnaire opens for a Dog whose profile already has levels above 0
- **THEN** those kinds show as selected at their saved intensity

### Requirement: Weights in setup
The Dog setup SHALL ask for the Dog's weight and the Handler's weight in kilograms with a slider that shows its value, SHALL also accept a typed value, SHALL validate them against plausible ranges (Dog 1 to 80 kg, Handler 30 to 200 kg), SHALL allow skipping, and SHALL derive the simulation's `pullStrength` as a clamped function of Handler weight divided by Dog weight, passed to Stages in the config snapshot. A skip SHALL use the default `pullStrength` of 0.8. The Dog weight control SHALL show the chosen breed's typical range as a hint.

#### Scenario: Weights recorded
- **WHEN** the user enters both weights
- **THEN** both are recorded

#### Scenario: Heavier Dog is harder to drag
- **WHEN** the Dog's weight is higher relative to the Handler's
- **THEN** the `pullStrength` used in Stages is lower

#### Scenario: Out-of-range value
- **WHEN** the user enters a Dog weight of 200 kg
- **THEN** the system rejects it and asks again

#### Scenario: Skipped
- **WHEN** the user skips the weights
- **THEN** `pullStrength` is 0.8

#### Scenario: Slider and typing agree
- **WHEN** the user types 12 kg for the Dog
- **THEN** the slider thumb sits at 12 kg and the bubble reads 12 kg

### Requirement: Guided first Stage
The system SHALL present the first Stage as an introductory learning loop comprising Theory Primer cards, a Checkpoint question, a guided walk simulation with event-triggered hints, and a Debrief. The Primer SHALL teach leash slack ("the smile"), movement controls, tension levels (green/yellow/red), the Poste anchor, and marking check-ins. The Checkpoint SHALL test the core stopping technique. The simulation SHALL show Coach marks for controls not yet used and one-shot, non-blocking event hints (leash color, marker, poste, approaching dog) and persist seen hints. The Debrief SHALL report handling feedback and conclude the first Stage before registration.

#### Scenario: Primer and Checkpoint precede the simulation
- **WHEN** the user continues from the Walk Plan
- **THEN** the Theory Primer cards and Checkpoint question are shown before the simulation begins

#### Scenario: Leash colors explained
- **WHEN** a new user's leash first becomes Taut in the first Stage
- **THEN** the meaning of the green, yellow and red leash is explained

#### Scenario: Marker explained
- **WHEN** a new user plays the first Stage
- **THEN** the Marker's purpose is explained before the first Reward Window

#### Scenario: Poste shown
- **WHEN** the leash first reaches its limit in the first Stage
- **THEN** the Poste is shown

#### Scenario: Coach marks
- **WHEN** a first guided Stage starts and the user did not use a control in the taste Stage
- **THEN** that control's Coach mark is shown and recorded as seen

#### Scenario: Approaching dog
- **WHEN** a dog first approaches in the first guided Stage and the warning has not been seen
- **THEN** the approaching-dog warning is shown and recorded as seen

#### Scenario: Replay
- **WHEN** the user replays the first Stage
- **THEN** hints already seen are not shown again

#### Scenario: Debrief before registration
- **WHEN** the first Stage walk finishes
- **THEN** the Debrief is shown with handling feedback before the registration prompt opens

### Requirement: Guided first walk is short
The guided first Stage's walk SHALL use a route short enough to complete in under 25 seconds of play at the Handler's top walking speed, and its Distractor SHALL appear around the middle of the route and cross before the end waypoint. Its scenery SHALL be denser than the default Stage's.

#### Scenario: Short route
- **WHEN** the guided first walk starts
- **THEN** the end waypoint is no more than 40 m from the Handler's start

#### Scenario: Completed in time
- **WHEN** a player walks straight to the end at top speed, stopping once for the Distractor
- **THEN** the Stage ends in under 25 seconds

#### Scenario: Distractor in the middle
- **WHEN** the Handler has walked about half of the route
- **THEN** the Distractor appears, and it crosses before the Handler reaches the end waypoint

#### Scenario: Distractor still appears
- **WHEN** the Handler walks the shortened route
- **THEN** the Distractor activates and crosses before the Handler reaches the end waypoint

#### Scenario: Denser scenery
- **WHEN** the guided first walk is loaded
- **THEN** its props per meter of route exceed the default scenario's and the scenario passes geometry validation

#### Scenario: Other Stages unchanged
- **WHEN** the taste Stage, the daily walk, the warm-up walk or the walk-with-distractions Node starts
- **THEN** each keeps its own route

### Requirement: Localized funnel
All onboarding, questionnaire, hint, paywall and auth text SHALL come from the i18n catalog in every supported language, defaulting to the device language.

#### Scenario: Spanish device
- **WHEN** the device language is Spanish
- **THEN** the funnel text appears in Spanish

### Requirement: Welcome screen
The system SHALL show the welcome actions to a new user on the splash screen itself once loading is done, not on a separate screen, with a single primary button that continues the funnel and a secondary "I already have an account" link to login, and SHALL NOT ask for any input on it. A user who already has a Dog record past the first funnel steps SHALL NOT see it.

#### Scenario: One action
- **WHEN** a new user reaches the welcome screen
- **THEN** one primary button is offered and no form field is shown

#### Scenario: Existing account
- **WHEN** the user follows "I already have an account" and logs in, and a cloud Dog is found
- **THEN** that Dog replaces the first-run record and the funnel resumes at that Dog's own step

#### Scenario: Returning user
- **WHEN** a user who has finished the funnel opens the app
- **THEN** the welcome screen is not shown

### Requirement: Dog name and look
The system SHALL ask for the Dog's breed, coat, name, and age band after the welcome screen, SHALL record all four in the Dog record, SHALL require a name of 1 to 20 characters after trimming, and SHALL use the name and age band in the funnel's later text and personal plan. Breed SHALL be chosen from a grid of drawn silhouette tiles, coat from colour swatches, and age band from selectable stage chips (puppy under 6 months, adolescent 6 to 18 months, adult, senior). Breed, coat, and age band SHALL NOT be re-prompted as unentered fields in Dog setup.

#### Scenario: Name and coat recorded
- **WHEN** the user enters "Luna", picks Border collie and a coat
- **THEN** the Dog record holds the name "Luna", that breed and that coat

#### Scenario: Name, coat and age recorded
- **WHEN** the user enters "Luna", picks Border collie, a coat, and "Cachorro (< 6 meses)"
- **THEN** the Dog record holds the name "Luna", that breed, that coat, and the "puppy" age band

#### Scenario: Empty name
- **WHEN** the user tries to continue with a blank name
- **THEN** the system does not continue and asks for a name

#### Scenario: Age band skippable
- **WHEN** the user enters a name and continues without picking an age band
- **THEN** the age band remains unset (null) and the funnel continues

#### Scenario: Name used in text
- **WHEN** the payoff is shown for a Dog named "Luna"
- **THEN** its text names Luna

#### Scenario: Dog without a name
- **WHEN** text that uses the Dog's name is shown for a Dog whose name is empty
- **THEN** it uses a neutral "your Dog" and the user is not prompted for a name

#### Scenario: Editable later
- **WHEN** the user later edits the Dog's name or age in settings
- **THEN** the new value is used wherever displayed

#### Scenario: Breed is optional to think about
- **WHEN** the user continues without touching the breed grid
- **THEN** the breed is Mestizo and the funnel continues

### Requirement: Taste Stage
The system SHALL run an unrecorded taste Stage on the simulation after the Dog's name and look, using a scenario tuned to end in a Reactive tier. On reaction or time limit, the system SHALL zoom in on the Handler and Dog, show the payoff over the Stage, and proceed to Dog setup without modifying the Dog record. The taste Stage SHALL show the Coach marks and the approaching-dog warning of `first-run-coaching`.

#### Scenario: The Dog reacts
- **WHEN** a new user plays the taste Stage
- **THEN** a trigger approaches, the Dog reacts, and the camera zooms in on the Handler and the Dog

#### Scenario: Control line, not a Hint
- **WHEN** the taste Stage starts
- **THEN** the drawn Coach marks are shown and each disappears when its control is first used
- **AND** no `seenHints` entry for a Hint is recorded; the only record is which controls the user has used

#### Scenario: Warning in the taste
- **WHEN** the taste Stage's trigger dog approaches
- **THEN** the approaching-dog warning is shown with the Dog's name
- **AND** it is not recorded as seen

#### Scenario: Nothing is learned
- **WHEN** the taste Stage ends
- **THEN** the Dog record is unchanged apart from the onboarding step

#### Scenario: Succeeding anyway
- **WHEN** a user holds the Dog until the time limit
- **THEN** the Stage ends at the limit and the payoff is shown over the Stage as for any other result

#### Scenario: Replayable only in the funnel
- **WHEN** the funnel is complete
- **THEN** the taste Stage is not offered again unless progress is reset

### Requirement: Payoff screen
The system SHALL show the payoff over the taste Stage once the camera has zoomed in on the Handler and the Dog, with no screen of its own in between: it names the Dog, says the Dog has reacted, that the game can improve it and will be tuned to the Dog, and has one primary button that continues to Dog setup.

#### Scenario: Continues to setup
- **WHEN** the user presses the payoff's button
- **THEN** Dog setup is shown

#### Scenario: Whatever the result
- **WHEN** the taste Stage ended by reaction or by time limit
- **THEN** the same payoff is shown

### Requirement: Taste matched to the Main Concern
The Taste Stage SHALL remain a leash Stage for every user and SHALL use the Distractor kind of the first outdoor Main Concern when there is one (dog, child, bicycle, skateboard, food). When every Main Concern is a Home Behaviour, or none is set, it SHALL use the approaching dog. The Payoff Screen SHALL name the Dog and, for a Home Behaviour, say that the Dog's Concerns will be tuned in the Personal Plan. The result SHALL be discarded.

#### Scenario: Bicycle concern
- **WHEN** the Main Concern is reacting to bicycles
- **THEN** the Taste Stage approaches the Dog with a bicycle, not a dog

#### Scenario: Biting concern
- **WHEN** the Main Concern is biting the owner
- **THEN** the Taste Stage is the approaching-dog Stage and its Payoff Screen says the Concerns will be tuned in the plan

#### Scenario: Skipped concern
- **WHEN** the user skips the Main Concern question
- **THEN** the Taste Stage is the approaching-dog Stage

### Requirement: Age and sex in setup
The Dog setup SHALL ask for the Dog's sex (male, female), skippable, and SHALL present the age band chosen during the initial profile step with ability to review or update it, saving changes to the Dog record.

#### Scenario: Answers recorded
- **WHEN** the user picks "adolescent" and "female"
- **THEN** the Dog record holds both

#### Scenario: Sex recorded
- **WHEN** the user picks "female" in setup
- **THEN** the Dog record records sex as female

#### Scenario: Age pre-selected from initial step
- **WHEN** the user arrives at the about part of setup having selected "puppy" in the profile step
- **THEN** "puppy" is pre-selected and can be modified or kept

#### Scenario: Skipped
- **WHEN** the user skips sex without selecting
- **THEN** setup continues and sex stays unset

### Requirement: Taste briefing
The system SHALL show a text-only briefing screen after the Dog's name and look and before the taste Stage starts, with one primary button that starts the Stage. All its text SHALL come from the i18n catalog.

#### Scenario: Content
- **WHEN** the briefing is shown
- **THEN** it names the Dog, says the user will walk the Dog and that another dog will approach, and gives the goal as keeping the Dog calm by moving away from the other dog
- **AND** it does not mention the Marker or promise that the Dog will stay calm

#### Scenario: Briefing before the taste
- **WHEN** the user finishes the Dog's name and look
- **THEN** the briefing is shown and the taste Stage has not started

#### Scenario: Starting the taste
- **WHEN** the user presses the briefing's button
- **THEN** the taste Stage starts, with its Coach marks, from its beginning

#### Scenario: Time does not run while reading
- **WHEN** the briefing is shown for any length of time
- **THEN** the taste Stage's time limit has not started counting

#### Scenario: Closed during the briefing
- **WHEN** the app is closed during the briefing and reopened
- **THEN** the briefing is shown again before the taste Stage

#### Scenario: Shown on every entry
- **WHEN** the taste is entered again, after a progress reset or after the app is closed during the Stage
- **THEN** the briefing is shown before the Stage starts

#### Scenario: Not a recorded step
- **WHEN** the briefing is shown or dismissed
- **THEN** the Dog record is unchanged apart from the onboarding step, and no `seenHints` entry is recorded

### Requirement: Training method and ecosystem overview
The system SHALL display an ecosystem overview screen after the Personal Plan, presenting the three core pillars of the app: the 3-step World trail loop (Theory lesson, Simulation node, Real-world mission), the Daily Walk (streak tracking, real-time composure and harmony scoring), and Barkdoku (spatial deduction mental challenge).

#### Scenario: Overview displayed
- **WHEN** the user advances past the diagnostic card and Personal Plan
- **THEN** the system displays the method overview explaining the 3-step World trail loop, the Daily Walk, and Barkdoku

#### Scenario: Proceed to guided stage
- **WHEN** the user taps the continue action on the method overview
- **THEN** the funnel proceeds to the introductory Theory Primer and Checkpoint of the first guided Stage

### Requirement: Personal plan reassurance note
The system SHALL display a reassurance note in the onboarding flow when the Dog has declared Concerns, explicitly informing the user that their specific concerns are addressed in World 2 ("Casa y umbrales") while World 1 provides the three foundational calm and communication basics required for training.

#### Scenario: Reassurance for declared concerns
- **WHEN** the user has declared at least one Home Concern
- **THEN** the reassurance note names their goal, states that World 2 tackles their concerns directly, and clarifies that World 1 establishes the necessary foundations

#### Scenario: Only scheduled Concerns are named
- **WHEN** a declared Home Concern has no Home Stretch in World 2 for this Dog (no Lesson yet, or left out of World 2)
- **THEN** the reassurance note does not name it, and a note with no Concern left is the standard welcome

#### Scenario: Dog without a name
- **WHEN** the Dog's name is blank
- **THEN** the reassurance title omits the name instead of inserting a placeholder phrase

#### Scenario: System back from the overview
- **WHEN** the user presses the system back on the method overview
- **THEN** the funnel returns to the Personal Plan

#### Scenario: No declared concerns
- **WHEN** the user has skipped or declared no Concerns
- **THEN** the reassurance note presents a standard welcome to the foundational curriculum

### Requirement: Language question in funnel
The system SHALL present a language selection screen after the welcome screen with Spanish and English options, SHALL pre-select the detected device language (or English if not Spanish), and SHALL immediately update the active application language and translations upon selection.

#### Scenario: Default pre-selection
- **WHEN** the language step is first displayed
- **THEN** the option corresponding to the device locale (or English if non-Spanish) is visually selected

#### Scenario: Language switch in funnel
- **WHEN** the user taps a different language option
- **THEN** the active application shell and subsequent funnel screens immediately switch to that language

#### Scenario: Advance to dog setup
- **WHEN** the user presses the continue button on the language step
- **THEN** the selected language is saved and the funnel advances to the Dog's name and look screen

#### Scenario: Back navigation to welcome
- **WHEN** the user triggers the back action on the language step
- **THEN** the funnel returns to the welcome screen without discarding the pre-selection

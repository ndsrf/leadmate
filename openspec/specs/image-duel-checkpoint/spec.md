# image-duel-checkpoint Specification

## Purpose
Adds a Checkpoint question kind where the user chooses the better of two stacked images, to make the quiz more engaging and to teach by showing good and poor handling rather than describing it.

## Requirements

### Requirement: Image duel question
A Checkpoint SHALL be able to contain an image duel question: a prompt, two images stacked top and bottom, one marked correct, and an explanation. The user SHALL answer by tapping one image.

#### Scenario: Question shown
- **WHEN** an image duel question is presented
- **THEN** the prompt and both images are visible together and each image is tappable

#### Scenario: Mixed Checkpoint
- **WHEN** a Checkpoint holds text and image duel questions
- **THEN** they appear in the authored order and the existing timer applies to each

### Requirement: Order is shuffled
The system SHALL show the correct image on top or at the bottom at random each time the question is shown.

#### Scenario: Repeat play
- **WHEN** the same question is shown on several plays
- **THEN** the correct image is not always in the same position

### Requirement: Verdict after answering only
The images SHALL NOT carry a right or wrong marker before the user answers. After answering, the system SHALL mark the correct and the chosen image with a check or cross badge, never by colour alone, and show the explanation.

#### Scenario: Before answering
- **WHEN** the question is shown
- **THEN** neither image has a check, cross or colour hint

#### Scenario: Wrong choice
- **WHEN** the user taps the poorer image
- **THEN** the chosen image shows a cross, the other a check, and the explanation shows

### Requirement: Image duel accessibility
Each duel image SHALL have a localized text description. The timer settings and the rule that answers never block the simulation SHALL apply to image duel questions as to text ones, and a screen reader SHALL be able to choose either image.

#### Scenario: Screen reader
- **WHEN** a screen reader user opens an image duel question
- **THEN** both images are announced with their descriptions and either can be chosen

#### Scenario: Timeout
- **WHEN** the time limit passes with no tap
- **THEN** the question counts as unanswered, the explanation shows and the simulation is not blocked

### Requirement: Pack format and compatibility
The Content Pack SHALL let a Node declare an image duel question with its two images in the Node's media and its text per language. Validation SHALL reject a duel without exactly two existing images and exactly one correct. An app older than the pack's minimum app version SHALL not load the pack.

#### Scenario: Valid duel
- **WHEN** an author adds a duel with two images and one correct answer
- **THEN** the pack validates

#### Scenario: Invalid duel
- **WHEN** a duel has one image or no correct image
- **THEN** validation fails and names the Node

#### Scenario: Older app
- **WHEN** an app below the minimum app version meets a pack that uses image duels
- **THEN** it keeps its bundled content instead of loading the pack

### Requirement: One image duel in every Node Checkpoint
Every Node Checkpoint except the onboarding introductory one SHALL hold exactly one image duel question among its three questions, and the other two SHALL be text questions. The duel SHALL test a point the Node teaches, through the theory Lesson placed before it or through its own exercise.

#### Scenario: Trail Node
- **WHEN** the user reaches the Checkpoint of a Node on a World's trail
- **THEN** one of its three questions is an image duel

#### Scenario: Home Stretch Node
- **WHEN** the user reaches the Checkpoint of a Home Stretch Node, in World 2 or in Other Home Behaviours
- **THEN** one of its three questions is an image duel

#### Scenario: Onboarding
- **WHEN** the user reaches the Checkpoint of the onboarding introductory Node
- **THEN** it is unchanged and holds no image duel

#### Scenario: Any age band
- **WHEN** a Node words a text question differently per age band
- **THEN** the duel's prompt, descriptions and explanation are not replaced by that wording

#### Scenario: Both languages
- **WHEN** the duel is shown in Spanish or in English
- **THEN** the prompt, both descriptions and the explanation are in that language over the same two pictures

### Requirement: Duel judges the Handler's choice
An image duel SHALL ask the user to judge a choice of the Handler, including when to act. The poorer picture SHALL show an ordinary handling mistake and SHALL NOT show yanking, shouting, scolding or physical force.

#### Scenario: Timing
- **WHEN** both pictures show the same action and differ only in what the Dog is doing
- **THEN** the prompt asks when to act, not which Dog is in a better state

#### Scenario: Poorer picture
- **WHEN** a duel is authored
- **THEN** neither picture shows a leash yank, a raised voice, a scolding or the Dog being forced

#### Scenario: Missed in the Debrief
- **WHEN** a duel was answered wrongly or missed
- **THEN** the better picture's description reads as the right answer to the prompt

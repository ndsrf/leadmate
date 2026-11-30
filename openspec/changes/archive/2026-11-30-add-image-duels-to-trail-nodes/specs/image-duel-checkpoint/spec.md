# Spec Delta

## ADDED Requirements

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

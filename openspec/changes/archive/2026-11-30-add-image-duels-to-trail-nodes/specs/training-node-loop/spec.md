# Spec Delta

## MODIFIED Requirements

### Requirement: Multi-question Checkpoint
The system SHALL ask three questions in the Checkpoint of every trail Node, each with exactly one right answer, all testing the theory Lesson placed before that Node. A question is either a text question with three options or an image duel with two pictures. The introductory Node of the onboarding funnel MAY ask a single question. Questions are shown one at a time with a "1 de 3" progress indicator.

#### Scenario: Three questions
- **WHEN** the user reaches the Checkpoint of a trail Node
- **THEN** three questions are shown one after another, each with a progress indicator, before the Interactive Simulation starts

#### Scenario: No going back
- **WHEN** the user has answered a question
- **THEN** the next question is shown and the answered one cannot be changed

#### Scenario: Questions cover the Lesson
- **WHEN** a trail Node's Checkpoint is authored
- **THEN** its three questions test different points of the theory Lesson (for example the why, a step and a common mistake), not three wordings of one point

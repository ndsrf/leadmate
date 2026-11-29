# account-sync Specification
- **Feature Map Section:** `account-sync`
- **Personas:** @persona:experienced-trainer


## Purpose
Defines accounts and the local-first replication of the user's profile data to Supabase. Local storage stays the source of truth ([ADR 0006](../../../docs/adr/0006-local-first-sync.md)).

## Requirements

### Requirement: Email and password auth
The system SHALL support sign-up, login, logout and password reset with email and password, SHALL persist the session across restarts, and SHALL NOT offer social login.

#### Scenario: Session persists
- **WHEN** a logged-in user restarts the app
- **THEN** they are still logged in

### Requirement: Email verification
The system SHALL let an unverified account sync for 7 days after sign-up and SHALL pause syncing after that until the email is verified, without limiting local play.

#### Scenario: Unverified after a week
- **WHEN** 8 days have passed since sign-up and the email is unverified
- **THEN** syncing pauses and the user is asked to verify, and play continues locally

### Requirement: Local-first operation
The system SHALL keep the Dog, its name, Equipment, weights, Trigger Profile, Learning Attributes, Streak, Walk Diary, `seenHints` and `trialStartedAt` in local storage as the source of truth, SHALL work fully offline, and SHALL replicate them to the account when online. The simulation SHALL NOT read or write storage or the network.

#### Scenario: Offline play
- **WHEN** a registered user plays with no connection
- **THEN** the Stage and its updates are saved locally and replicated at the next sync

#### Scenario: Name replicated
- **WHEN** a registered user renames the Dog and later syncs
- **THEN** the account holds the new name, and a second device shows it after its next sync

#### Scenario: Record from before names
- **WHEN** a Dog record without a name is synced
- **THEN** it is accepted and the name is empty, the text shows a neutral "your Dog", and the user can set a name in settings

### Requirement: Migration on registration
The system SHALL upload the existing local data to a brand-new account without prompting.

#### Scenario: New account
- **WHEN** a user registers an account that has no Dog
- **THEN** the local Dog and progress are uploaded

### Requirement: Existing Dog on the account
When the user registers or logs in on a device and the account already has a Dog, the system SHALL show both with a one-line summary each (name, Streak, Node progress) and SHALL ask which to keep. It SHALL NOT merge or overwrite silently, and SHALL keep the discarded side as a local backup for 30 days. A device still at the welcome screen that was never paired holds nothing, so the account's Dog replaces it without asking.

#### Scenario: Choose the cloud Dog
- **WHEN** the user chooses "Keep the cloud Dog"
- **THEN** the cloud Dog replaces the local one and the local one is backed up for 30 days

#### Scenario: First-run device
- **WHEN** a user logs in from the welcome screen of a device that was never paired and the account has a Dog
- **THEN** the account's Dog replaces the empty one without a prompt and resumes at its own onboarding step

### Requirement: Conflict resolution
The system SHALL resolve conflicting edits per record by last-write-wins on `updatedAt`, SHALL union Walk Diary entries by date and Node or Mission, SHALL merge Mission state with a passed Mission winning over an active one, SHALL union the seen Fixes, SHALL union Activity Log entries by time, kind and item (keeping the newest 500), SHALL keep the best Daily Stage score per date, SHALL keep the earlier first Daily Barkdoku solve per date, SHALL keep the longer Streak (the later `lastActiveDate` for the current run, the maximum for the best), SHALL keep the being-alone answer if either copy has one (the winning copy's when both do, together with that copy's level for being alone when only the other copy answered), and SHALL NOT blend Learning Attributes field by field.

#### Scenario: Two devices edit
- **WHEN** two devices change the Learning Attributes offline
- **THEN** the record with the later `updatedAt` wins whole

#### Scenario: Diary entries from both devices
- **WHEN** each device logged a different day
- **THEN** both days are present after sync

#### Scenario: Mission passed on one device
- **WHEN** one device passed a Mission while the other, with a later `updatedAt`, still has it waiting
- **THEN** the Mission is passed after sync

#### Scenario: Activity from both devices
- **WHEN** each device logged different activity offline
- **THEN** the Diary shows the activity of both after sync, with no entry duplicated

#### Scenario: Daily Barkdoku solved on both devices
- **WHEN** one device first solved today's Daily Barkdoku at 09:00 in 2:10 and the other at 20:00 in 1:50
- **THEN** after sync today's Daily Solve Time is 2:10 on both devices

#### Scenario: Being alone answered on one device
- **WHEN** one device answered the being-alone question while the other, with a later `updatedAt`, has not
- **THEN** after sync both devices hold the answer, the card is not shown again, and the level for being alone is the answering device's

#### Scenario: Answered on both devices
- **WHEN** both devices answered the being-alone question differently
- **THEN** the answer and level of the record with the later `updatedAt` win

### Requirement: One Dog per account
The system SHALL support one Dog per account, and the stored rows SHALL be keyed by `user_id` and `dog_id`, protected by row-level security so a user can only access their own rows.

#### Scenario: Other user's rows
- **WHEN** a user queries another user's Dog
- **THEN** no rows are returned

### Requirement: Remote level configs
The system SHALL fetch remote level configs, validate them against the same schema as bundled configs, cache them, record the `configVersion` in the Stage payload, and fall back silently to bundled configs when a remote config is invalid or unreachable. Daily Stages SHALL always use the bundled generator.

#### Scenario: Unreachable
- **WHEN** the device is offline
- **THEN** the bundled config is used and no error is shown

#### Scenario: Invalid config
- **WHEN** a remote config fails validation
- **THEN** the bundled config is used

### Requirement: Account deletion
The system SHALL let the user delete their account in the app, which SHALL delete all their rows in the cloud and sign them out, keeping local data unless they also clear it.

#### Scenario: Delete
- **WHEN** the user confirms account deletion
- **THEN** all their cloud rows are removed and they are logged out

### Requirement: Owed state merge
On multi-device sync, a Mission SHALL be owed after the merge when either copy holds it as owed and neither copy has passed it, keeping the earliest skip time. A passed Mission SHALL win over an owed one.

#### Scenario: Skipped on one device
- **WHEN** device A skipped a Mission that device B still shows as waiting
- **THEN** after sync both devices show it owed and the Stops after it open

#### Scenario: Passed wins over owed
- **WHEN** device A shows a Mission owed and device B has passed it
- **THEN** after sync the Mission is passed and not owed

### Requirement: Signed-out account status
While no account is signed in, the Account section of Settings SHALL say where the Dog is kept. On a device with no Pairing it SHALL say the progress is only on this device. On a device still paired with an account's Dog it SHALL say the Dog is still saved in the account but does not sync until the user logs in again.

#### Scenario: Never paired
- **WHEN** a user who has never signed in on this device opens Settings
- **THEN** the Account section says the progress is only on this device

#### Scenario: Logged out but still paired
- **WHEN** a user logs out and opens Settings
- **THEN** the Account section says the Dog is still saved in the account and does not sync until they log in again

#### Scenario: After Reset Progress on a paired device
- **WHEN** a signed-out user on a paired device completes Reset Progress and later opens Settings
- **THEN** the Account section says the progress is only on this device

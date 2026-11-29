# Metrics Taxonomy

Canonical business outcome and simulation telemetry event definitions across LeadMate.

## Simulation & Handling Events

| Event Name | Attributes | Definition |
| --- | --- | --- |
| `walk_started` | `stage_id`, `world_id`, `dog_mode`, `channel` | Emitted when a Stage or encounter series begins in the Stage view. |
| `walk_completed` | `stage_id`, `duration_ms`, `handling_score`, `slack_ratio`, `peak_arousal`, `disengagements_marked` | Emitted when the Debrief payload is produced upon reaching the final waypoint or completion condition. |
| `marker_pressed` | `stage_id`, `latency_ms`, `timing_grade`, `dog_arousal_at_mark` | Emitted when the Handler activates the Marker button in response to a Distractor. |
| `daily_stage_completed` | `date_seed`, `handling_score`, `is_first_of_day`, `streak_count`, `rusty_dog_cleared` | Emitted on completion of "El Paseo del Día" (Daily Stage). |
| `node_completed` | `node_id`, `world_id`, `step_type`, `paws_awarded` | Emitted when completing a campaign step (Theory, Checkpoint, Sim, Debrief). |
| `streak_updated` | `streak_days`, `action` (`incremented`, `retained`, `broken`) | Emitted when the user's daily walk streak changes. |

## Content & OTA Events

| Event Name | Attributes | Definition |
| --- | --- | --- |
| `content_update_checked` | `channel`, `installed_version`, `remote_version`, `status` | Emitted during start-up when querying for remote Content Packs. |
| `content_pack_applied` | `channel`, `content_version`, `format_version`, `pack_hash` | Emitted when a validated Content Pack is promoted to active runtime. |
| `content_validation_failed` | `channel`, `attempted_version`, `error_code` | Emitted if a remote pack fails schema or asset integrity checks. |

## Monetization & Account Events

| Event Name | Attributes | Definition |
| --- | --- | --- |
| `paywall_viewed` | `source_screen`, `dog_concern` | Emitted when the Plus membership paywall is rendered. |
| `subscription_started` | `package_id`, `is_trial` | Emitted via RevenueCat listener when a subscription is purchased. |
| `account_sync_completed` | `install_id`, `records_merged` | Emitted when local dog records sync with Supabase cloud backup. |

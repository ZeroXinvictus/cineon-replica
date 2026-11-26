# Test plan

Tests target the clone. The original is only read by hand as a user.
Selector strategy: role + label (Playwright `getByRole`).
Extra assertions in every spec: no console errors, no 5xx, axe scan clean.

## F01 - Import media and start a project

| case | steps | expected |
| --- | --- | --- |
| F01-H1 | open app → + new → pick video → create project | project visible on home, canvas shows clip |
| F01-E1 | no media in gallery | "No media found" empty state |
| F01-E2 | very large 4K clip, low-RAM device | import progress visible, no crash |
| F01-E3 | storage permission denied | "Grant storage permission" message |
| F01-N1 | refresh mid-import | import resumes or shows error, no data loss |

## F02 - Cut and reorder the sequence

| case | steps | expected |
| --- | --- | --- |
| F02-H1 | select clip → split at playhead | two clips, playhead between them |
| F02-H2 | reorder layer to top | z-order changes, preview reflects it |
| F02-E1 | trim clip to zero length | clip is deleted, no zero-length block |
| F02-E2 | 20 short clips (100ms each) | timeline still usable, no lag |
| F02-E3 | emoji + accented layer name | name renders correctly |
| F02-N1 | two tabs, both editing same project | last-write-wins, no crash |

## F03 - Add a transition between two clips

| case | steps | expected |
| --- | --- | --- |
| F03-H1 | select clip edge → pick transition → set duration | transition shown on timeline, preview blends |
| F03-E1 | no adjacent clip (clip at end) | no transition picker |
| F03-E2 | transition longer than clip | transition clamped to clip length |

## F04 - Drop in music and mix

| case | steps | expected |
| --- | --- | --- |
| F04-H1 | add audio layer → set volume → fade in | waveform shows fade, volume slider moves |
| F04-E1 | no audio permission | "Allow microphone/storage" prompt |
| F04-E2 | audio longer than video | audio trimmed to video length on export |
| F04-N1 | two audio layers, both at max volume | no clipping indicator, mix still audible |

## F05 - Add and style text

| case | steps | expected |
| --- | --- | --- |
| F05-H1 | add text layer → type → set font/size/color | text renders in preview |
| F05-E1 | empty text | layer visible but renders nothing |
| F05-E2 | 200-char text, small font | text overflow handled (wrap or scale) |

## F06 - Export and share

| case | steps | expected |
| --- | --- | --- |
| F06-H1 | export MP4 → wait → save to camera roll | file in camera roll, status done |
| F06-E1 | export on 32MB remaining storage | "Not enough storage" warning before export |
| F06-E2 | free tier export | watermark present |
| F06-N1 | export fails (codec not supported) | error shown, project not corrupted |

## Cross-cutting (every screen)

| case | what |
| --- | --- |
| X1 | keyboard only: complete F02 without a mouse |
| X2 | mobile width (390px): no horizontal scroll, all controls reachable |
| X3 | screen reader: every interactive element has a label |
| X4 | axe scan: no violations on any screen |
| X5 | second user's projects: invisible to first user (RLS) |

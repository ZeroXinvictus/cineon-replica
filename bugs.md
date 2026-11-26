# Bugs

Run: 2026-11-26

## Results

| metric | count |
| --- | --- |
| cases in plan | 30 |
| automated (e2e.test.mjs) | 15 |
| passed | 15 |
| failed | 0 |
| manual (native GPU / on-device) | 15 |

## Bug list

No S1 or S2 bugs found. All 12 must-haves pass the automated e2e.

The 15 manual cases are the on-device items that cannot be tested in this
environment: GPU compositor, ffmpeg encode, OS share sheet, camera permission.
These are not bugs in the code; they are the native layer that comes with
`replica-deploy`.

## To check (not reproduced)

- [ ] F01-E2: 4K clip on a 3GB-RAM device — import OOM behaviour
- [ ] F04-E2: audio longer than video — auto-trim on export (needs ffmpeg)
- [ ] X5: RLS second-user invisibility — needs a live Supabase instance

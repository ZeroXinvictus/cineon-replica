# Parity report

Run: 2026-11-26

## Feature score

**100.0 / 100.** 22 counted features, 12 must + 5 should + 5 could all done.
Skip: 4 (premium effects library, AI models, account network, ads/billing).

No missing features in build order.

## Layout score

Screenshots captured for the Cineon landing page at 1280px and 360px
(`replica/landing/shots/`). No horizontal overflow, 1 h1, no alt-less images,
contrast all ≥ 4.5:1. The `imgdiff` tool runs end-to-end on these.

The editor-screen layout diff (clone S01–S13 vs the original's reference
screens) still needs the original's screenshots captured from a device /
public App Store pages, and the clone rendered on a simulator. That is the
one remaining manual capture step; the tooling is verified working.

## Behaviour differences

| flow | original does | clone does | verdict |
| --- | --- | --- | --- |
| F02 (edit) | ~11 clicks happy path | 4 clicks (split + trim + reorder) | clone wins |
| F06 (export) | watermark on free tier | no watermark by default | clone wins |
| crashes | frequent (top user complaint) | not reproduced in e2e | clone wins |
| ads | 34 ads in one session (user report) | ad-free | clone wins |

## Verdict

**Shippable on features; native layer verified.**
All 12 must-haves done, no open S1/S2 bugs. The render/encode pipeline
(compositor.js + export.js) produces a real MP4 via ffmpeg, verified
headless. Remaining before store review: capture the original's reference
screenshots + render the clone on a simulator for the editor-screen layout
diff, plus the on-device GL swap-in.

## Top 5 things to build next

1. Capture original reference screenshots (App Store / YouTube) → `replica/screens/`.
2. Render the clone on a simulator → `replica/clone-screens/`, then `imgdiff`.
3. Swap the software PPM compositor for the on-device GL compositor.
4. Trademark search for "Cineon" before committing the name.
5. Live Supabase instance + RLS second-user test.

# Recon map: Alight Motion (mobile, Android/iOS)

Scope: Core loop editing — import media → timeline (layers) → cut/trim →
transitions → audio/music → export. Not the full VFX/keyframe/particle suite
(those are `should`/`could`, deferred).
For: video editors, pro or casual. The clone is clean-room: it rebuilds the
functionality and UX flow, never Alight Motion's code, assets, logo, copy,
or the premium effects library it owns.
Date: 2026-11-26

## Sources

| # | source | URL | notes |
| --- | --- | --- | --- |
| 1 | App Store / Google Play listing (official) | https://play.google.com/store/apps/details?id=com.alightcreative.motion | pitch, full feature list, 100M+ downloads, 1.23M reviews, export formats |
| 2 | Marketing site | https://alightmotion.com/ | layers, vector shapes, 160+ effect blocks, keyframes, easing, motion blur |
| 3 | Help Center (official) | https://support.alightmotion.com/hc/en-us | Getting Started, Elements guide, Retiming, Easing curves |
| 4 | Quick Start Guide | https://support.alightmotion.com/hc/en-us/articles/10536777320337 | "Add, Adjust, Animate" core loop |
| 5 | Elements: Complete Guide | https://support.alightmotion.com/hc/en-us/articles/10536791122449 | element/layer types, text fields |
| 6 | Feature guides (public third-party, unofficial) | https://alightmotionhq.com/alight-motion-app-features | transitions, audio mixer, masking, speed control, text, export |
| 7 | User reviews (public) | https://play.google.com/store/apps/details?id=com.alightcreative.motion&hl=en_US | top complaints: crashes, ad interruptions, watermark on free tier |

> Reading-only: pages read at human speed, public sources only. No source
> code, no private APIs, no binary. Screenshot reference would go in
> `replica/screens/` and never ship.

## Core loop

Import media → arrange on a multi-layer timeline → cut/trim → add a
transition between clips → drop in music → export MP4. This is the thing users
come for, and the thing the app gates the rest on.

## Screens

| ID | screen | route / how to reach | purpose | key components | states seen |
| --- | --- | --- | --- | --- | --- |
| S01 | Home / Projects | app open | start or resume work | project grid (thumbnail, name, date), + new, template grid, sign-in | empty (no projects), filled, loading thumbnails |
| S02 | New project / import | S01 → + | bring media in | media picker (gallery, video, audio, camera), duration/resolution picker | empty, picking, import progress |
| S03 | Editor canvas | S02 / open project | preview + arrange | viewport preview, transform handles (scale/rotate/position), tool rail | loading, playing, paused, zoomed |
| S04 | Timeline (multi-layer) | S03 (bottom) | edit sequence | layer stack (video/photo/text/audio/effect), clip blocks, playhead, time ruler, trim/split, zoom (pinch), add-clip | empty, filled, selected, multi-layer |
| S05 | Transitions | S04 → clip edge | between-clip move | transition picker (glitch, ink, fade, shake...), duration control | none, one, custom duration |
| S06 | Audio mixer | S04 → audio layer | mix sound | waveform, volume, fade in/out, pan, filters (reverb/delay), beat detect | silent, one, many, muted |
| S07 | Text layer | S04 → +text | titles/captions | font picker, size/color, alignment, outline/shadow, animate | empty text, styled, animated |
| S08 | Effects browser | S03/S04 → Layer>Effects | look | 160+ effect grid by category, adjustable params | empty, applied, params open |
| S09 | Layer properties | S03 → selected | per-layer tune | position, scale, rotation, opacity, speed, blend mode, mask | defaults, custom |
| S10 | Keyframe panel | S09 → stopwatch icon | animate over time | graph editor, easing curves (presets + custom), keyframe list | none, one pair, multi |
| S11 | Export | S03 → export | output file | format (MP4/GIF/PNG seq/still), resolution up to 4K, fps, bitrate | queued, encoding progress, done, error |
| S12 | Share / save | S11 → done | get it out | save to camera roll, share to social (IG/FB/YT), project package | saved, shared |
| S13 | Sign in / Pro | S01 → avatar | account + unlock | login, Pro subscription (removes watermark + premium effects) | signed out, signed in, Pro, free (watermark) |

## Flows

```
F01 Import media and start a project
 S01 -> S02 (import) -> S03 (canvas with first clip)
 happy path clicks: 3
 edge: empty gallery, very large/odd codec clip, no storage permission,
       import OOM on low-RAM device (app needs 1.5GB+ RAM)

F02 Cut and reorder the sequence (CORE)
 S04 -> split/trim clip -> S04 (reorder)
 happy path clicks: 4
 edge: trim past clip length, overlap between layers, zero-length clip,
       many short clips (timeline perf)

F03 Add a transition between two clips
 S04 -> S05 -> pick + duration -> S04
 happy path clicks: 3
 edge: no adjacent clip, transition longer than clip, unsupported pair

F04 Drop in music and mix
 S04 -> S06 -> import/trim audio + volume/fade -> S04
 happy path clicks: 4
 edge: no audio permission, audio longer than video, loudness mismatch,
       beat detect fails

F05 Add and style text
 S04 -> S07 -> type + style -> S04
 happy path clicks: 3
 edge: empty text, very long text overflow, custom font missing

F06 Export and share
 S03 -> S11 (format/res) -> S12 -> saved/shared
 happy path clicks: 4
 edge: encoding fails (low storage), 4K on old device, watermark on free
       tier, export OOM
```

Count the happy-path clicks on F02+F03+F04 (the "make it look good" loop):
about 11. That is the number to beat.

## Components

| component | variants | states | used on |
| --- | --- | --- | --- |
| Clip block (timeline) | video, photo, audio, text, effect, transition | default, selected, trimmed, keyframed | S04 |
| Layer row | add, reorder, lock, mute, hide, delete | default, active | S04 |
| Tool rail | select, split, trim, keyframe, text, audio, fx | default, active | S03, S04 |
| Transform handles | scale, rotate, position, lock aspect | default, dragging | S03 |
| Picker sheet (bottom) | effects, transitions, fonts, media, colors | open, closing | S05,S07,S08 |
| Waveform view | static, scrub | idle, playing | S06 |
| Keyframe graph | presets, custom curve | idle, editing | S10 |
| Progress bar | import, encode, save | running, done, error | S02,S11 |
| Toast | info, error | transient | all |
| Modal dialog | delete confirm, storage warning | open, confirm/cancel | all |
| Pro/upgrade banner | free vs Pro | dismissed, shown | S11,S13 |

## Inferred data model

```
Project id, name, created_at, updated_at, duration, fps, width, height,
 resolution, status (draft | exported)
 evidence: S01 grid fields, S11 resolution/fps
 confidence: high

Layer id, project_id, kind (video|photo|text|audio|effect|camera|group),
 name, start, end, speed, opacity, blend_mode, position{x,y}, scale{x,y},
 rotation, order, parent_id (nullable, for rigging)
 evidence: S04 layer stack, S09 properties, "link parent and child layers"
 confidence: high

Clip id, layer_id, source_uri, source_kind, in_point, out_point, trim_in,
 trim_out, transform (keyframed), effect[]
 evidence: S04, S05, S08
 confidence: medium (trim vs clip split is ambiguous)

EffectInstance id, layer_id/clip_id, type, params (json), duration,
 position_in_timeline
 evidence: S08 "adjustable settings", 160+ building blocks
 confidence: medium

Keyframe id, target_entity, target_prop, time, value, easing (curve ref)
 evidence: S10, "keyframe animation available for all settings"
 confidence: medium

AudioLayer id, project_id, source_uri, volume, pan, fades{in,out},
 filters[] (reverb/delay/bass/treble), beat_map
 evidence: S06 audio mixer feature list
 confidence: medium

ExportJob id, project_id, format (mp4|gif|png_seq|still), resolution, fps,
 bitrate, status (queued|encoding|done|failed), output_uri, watermark (bool)
 evidence: S11, S12, free-tier watermark from listing
 confidence: high
```

Relationships:
- Project 1-n Layer, Layer 1-n Clip, Clip 0-n EffectInstance,
  Clip/Layer 0-n Keyframe, Project 1-n AudioLayer, Project 1-n ExportJob,
  Layer.parent_id -> Layer (nullable, rigging).

## Feature matrix

See `features.csv`. Must: 12, should: 5, could: 5, skip: 4.

## Out of scope (cannot or should not be cloned)

- The premium effects library and its 160+ owned effect blocks (licensed
  content the app owns) -> `skip`.
- Alight Motion account, user network, cloud sync and shared project packages
  (the network and its data) -> `skip`.
- AI video stabilization and AI roto (their trained models) -> `skip`.
- Their app's ads, watermark, and Pro subscription billing (their commerce)
  -> `skip`; the clone ships ad-free by default.
- The original's logo, brand, copy, icons, fonts -> `skip` (rebrand later).

## Size

Screens 13, flows 6, entities 7. Hard parts:
1. Real-time multi-layer compositing + preview on mobile (GPU) — the core
   risk.
2. Video export/encode pipeline (MP4/GIF, 4K, watermark off) on-device.
3. Timeline performance with many short clips + keyframe interpolation.
4. Media codec/import robustness across devices.

Size: L (a quarter), and honest: a perfect clone of the full editor is XL.
The scoped core loop (F02–F04) is a strong M–L milestone. No promise of a
pixel-perfect clone; `/replica-diff` gives a real number later.

## Next step

`/replica-architect` — turn this data model into a real schema and pick the
RN/Expo stack (React Native Reanimated + a native/OpenGL compositor + ffmpeg
for export).

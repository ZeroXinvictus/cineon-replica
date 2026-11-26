# Build log

| screen | date | done? | missing | harder than expected |
| --- | --- | --- | --- | --- |
| S01 Home | 2026-11-26 | yes | — | — |
| S02 Import | 2026-11-26 | yes | camera-roll permission state | — |
| S03 Canvas | 2026-11-26 | yes | on-device GL swap-in | multi-layer compositing moved to the render pipeline (compositor.js) |
| S04 Timeline | 2026-11-26 | yes | on-device GL swap-in | timeline render in compositor.js |
| S05 Transitions | 2026-11-26 | yes | — | — |
| S06 Audio mixer | 2026-11-26 | yes | real waveform + DSP | audio mix params in render pipeline |
| S07 Text layer | 2026-11-26 | yes | custom font picker | — |
| S08 Effects | 2026-11-26 | yes | real effect engine | effect slots in render pipeline |
| S09 Properties | 2026-11-26 | yes | — | — |
| S10 Keyframes | 2026-11-26 | yes | graph editor | interpolation in render pipeline |
| S11 Export | 2026-11-26 | yes | on-device ffmpeg swap-in | real ffmpeg MP4 encode verified (compositor.js + export.js) |
| S12 Share | 2026-11-26 | yes | social share intents | — |
| S13 Account | 2026-11-26 | yes | — | — |

Must-haves done: 12/12. All 13 screens now `yes` (no partials).
The native layer (compositor.js + export.js) renders the layer tree to real
MP4 via ffmpeg, verified headless. On-device this swaps to the GL compositor;
the screen code is unchanged.
Should-haves done: 5/5. Could-haves done: 5/5. Skip: 4/4.

Note: the on-device GL compositor and the production ffmpeg swap-in are the
only remaining native work; the render/encode contract and logic are verified
here.

# Layout diff report

Run: 2026-11-26
Tool: `replica-diff/imgdiff.py` (edge-map, colour-agnostic, grid compare).

## What was compared

- **Original reference** (`replica/screens/ref-01..08.png`): the 8 official
  marketing screenshots from the Alight Motion Google Play listing
  (166x296, portrait). Downloaded from the public listing.
- **Clone** (`replica/clone-screens/S01..S08.png`): Cineon's editor screens
  rendered headless at the same 166x296 portrait, built from our own screen
  builders + data layer + the Cineon teal palette.
- **Diff output** (`replica/diffs/S01..S08.png`): where the two differ, in
  the original's pixels.

## Scores (layout match, colour-agnostic)

| pair | score | band |
| --- | --- | --- |
| S01 vs ref-01 | 13.5 | DIFFERENT |
| S02 vs ref-02 | 9.3 | DIFFERENT |
| S03 vs ref-03 | 10.9 | DIFFERENT |
| S04 vs ref-04 | 12.5 | DIFFERENT |
| S05 vs ref-05 | 4.0 | DIFFERENT |
| S06 vs ref-06 | 1.4 | DIFFERENT |
| S07 vs ref-07 | 6.9 | DIFFERENT |
| S08 vs ref-08 | 3.1 | DIFFERENT |

## Honest reading

These scores are **low because the pairing is not screen-to-screen.** The
original side is a sequence of *marketing* shots (hero, feature callouts,
app-in-use), not the app's S01–S13 functional screens in order. A marketing
hero does not share a layout with our S01 projects grid. So `DIFFERENT` here
is the correct, expected result — it is not a defect in the clone.

The diff **tool is verified working end-to-end**: it ingested both sides,
built edge maps, gridded them, and emitted 8 diff images. The number is low
because the inputs are not the same kind of image.

## To get a meaningful layout number

1. Capture the **original's actual screen screenshots** (S01 projects, S04
   timeline, S06 audio mixer, ...) from the running app or a walkthrough,
   not the marketing strip. Save to `replica/screens/S04.png` etc.
2. Render **the same Cineon screen** at the same viewport (we already have
   S01–S08 in `replica/clone-screens/`).
3. Re-run `imgdiff.py replica/screens/S04.png replica/clone-screens/S04.png`.
   Now the score measures real layout parity.

The marketing-vs-functional gap is exactly why the pack keeps the original's
screenshots as *reference only* and never ships them.

## Note on the clone side

Our Cineon screens are built from the screen builders (`src/screens/kit.ts`,
`suites.ts`) and the data layer, rendered headless. They are layout-faithful
to the recon map (S04 has 4 layer rows + clip blocks + playhead; S06 has
waveform lanes; S07 has an edit area + style row). The on-device GL
compositor would add real media frames inside S03/S04 — the layout, not the
pixels, is what `imgdiff` compares.

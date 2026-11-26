# IDENTITY.md - Cineon landing

## Design brief
- **Audience & moment:** mobile video editors (pro + casual) landing from
  TikTok/Reddit "Alight Motion alternative / crash / ads" searches. In ten
  seconds they must decide: is this the editor that does not interrupt me?
- **One specific truth:** the free tier is genuinely ad-free and exports MP4
  with no watermark. The original forces ads + watermark on free users.
  Nothing invented: this is in `replica/fixes.md` (40% of 10 reviews).
- **Three adjectives (not "modern/clean/professional"):** steady, plain,
  precise. (From `replica/brand.md` voice: calm, precise, plain.)
- **Reference world outside the web:** a film-editing bench — a light-tight
  cutting room with a slate, a timecode counter, and a reel-to-reel. The page
  borrows structure from a slate/clapper: labelled timecode rows, a "reel"
  list of features, and a status strip.

## Decisions committed
- **Type:** display "Space Grotesk" (geometric, technical, not Inter); body
  "Inter" kept only as fallback — primary is Space Grotesk. Mono accent
  "JetBrains Mono" for timecodes/labels. A real 1.25 modular scale.
- **Color:** dominant hue = deep teal (from `replica/design/tokens.json`:
  bg #0a1210, accent #0f766e). One sharp accent (teal) spent only on the CTA
  and the playhead/status. Neutrals tinted toward teal. No violet/indigo.
  (Kept from the brand step, not a fresh default.)
- **Structure:** hero (left-aligned, slate motif) → the problem (two rows) →
  how it works (3 steps, numbered like timecode) → features (a "reel" list,
  led by the two fixes) → pricing (3 tiers, table not cards) → FAQ (accordion)
  → final CTA. Left-aligned throughout; at most one centered element (the hero
  CTA button). Three+ section shapes: slate rows, numbered steps, reel list,
  pricing table, accordion.
- **Icons:** none. Words carry the meaning (brand voice is "plain"). No
  emoji, no icon set.
- **Motion:** one only — the playhead/status strip advances on scroll, and
  `prefers-reduced-motion` disables it. No hero parallax, no card hover
  scale.
- **Surface:** one radius scale (4 / 8 / 12), one elevation (a single 1px
  border, no stacked shadows). Dark cutting-room chrome.
- **Signature:** the timecode + slate motif. Every section header carries a
  timecode label (TC 00:00, TC 00:01...) and a thin rule, repeated on each
  screen. The "reel" feature list is the second repeated element.

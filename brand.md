# Brand: (name TBD - pick from the 5 below)

Angle: "For mobile editors tired of ads and crashes: ad-free by default,
stable first."

## Name candidates (5 after cut)

| # | name | style | why |
| --- | --- | --- | --- |
| 1 | **Steady** | descriptive | says the angle directly: no crashes, no interruptions |
| 2 | **Frameflow** | compound | frame (video) + flow (smooth, uninterrupted) |
| 3 | **Cineon** | invented | cine (film) + on (working, not broken); short, spellable |
| 4 | **Anchor** | metaphor | holds your edit in place; stable |
| 5 | **Cutwell** | verb compound | cut (editing) + well (done right); says "we cut it properly" |

**Recommended: Cineon**
- Short (6 letters), spellable after one hearing, no awkward meaning in
  English/Spanish/Indonesian/French/German.
- Not similar to "Alight Motion" in sound, look or meaning.
- Says something about video (cine) + works (on), matches the stability angle.
- Available domain likely: cineon.app, cineon.video.

## Checks to run (before spending money)

| check | where | status |
| --- | --- | --- |
| US trademark (class 9 + 42) | tmsearch.uspto.gov | to run |
| EU trademark | euipo.europa.eu eSearch | to run |
| Canada | ised-isde.canada.ca | to run |
| WIPO global | wipo.int/branddb | to run |
| domain cineon.app / .video / .com | whois | to run |
| App Store + Play search | store search "Cineon" | to run |
| handles (X, IG, TikTok, GitHub) | each platform | to run |
| web search "Cineon video editor" | Google | to run |

These are screening checks, not legal clearance. A trademark lawyer should
run a proper search before the name is committed.

## Palette

New palette, different family from Alight Motion's signature.
Alight Motion brand: dark UI, blue/purple accents.
Cineon: **teal** primary (different hue family), dark chrome, warm accent.

| role | value | note |
| --- | --- | --- |
| bg | #0a1210 | near-black teal, darker than Alight's #0d0f12 |
| surface | #12201d | dark teal surface |
| surface-raised | #1a2f2a | raised panels |
| border | #2a4a42 | muted teal border |
| border-input | #5b8a80 | focus ring (≥3:1 on bg) |
| text | #e0f2ee | light mint |
| text-muted | #7fb8a8 | muted mint |
| accent | #14b8a6 | teal-500 (primary CTA) |
| on-accent | #ffffff | white on teal |
| danger | #f0566a | kept |
| success | #34c759 | kept |
| warning | #f5b544 | kept |
| playhead | #ffd60a | kept |

Check: `python3 contrast.py replica/design/tokens.json` must exit 0.

## Logo brief

- Idea: a single film frame with a play triangle, minimal, geometric.
  Ties to "Cineon" (cine = film frame, on = the frame is live/working).
- Mark type: symbol + wordmark (symbol works at 16px favicon).
- Must work at 16px favicon and 1024×1024 app icon (no transparency on iOS).
- Deliverables: SVG (symbol + wordmark), 1024×1024 app icon, favicon set,
  social image 1200×630.
- Must not resemble Alight Motion's logo: Alight uses a stylised "A" /
  light-burst mark. Cineon's frame-triangle is a different shape family.

## Voice

Three words: **calm, precise, plain.**
- calm: no exclamation marks, no "amazing!", no hype. The app is a tool.
- precise: names say what they do. "Split clip" not "Chop chop!"
- plain: sentences a user reads at 2am after a long edit. No jargon.

Do / Don't:

| do | don't |
| --- | --- |
| "Split the clip at the playhead." | "CHOP YOUR CLIP INTO PIECES!!" |
| "Export is done. Saved to your camera roll." | "Your masterpiece is ready to share with the world!" |
| "No storage permission. Allow it in Settings to import media." | "Oh no! Something went terribly wrong. Please check your cosmic alignment." |
| "This project has 4 layers." | "Wow, look at all those layers you have!" |
| "Free tier exports with a small watermark." | "Unlock PRO power and unleash your creativity!" |

## Rewritten key strings (fresh, none echoing the original)

| string | before (placeholder) | after |
| --- | --- | --- |
| App name | (none) | Cineon |
| Sign up button | "Sign up" | "Create your account" |
| Empty state (home) | "No projects yet." | "Nothing here yet. Start a project to begin editing." |
| Main CTA (import) | "+ New project" | "Start a project" |
| Export done | "Export complete" | "Saved to your camera roll." |
| Export error | "Something went wrong" | "Export failed. Check your storage space and try again." |
| No media | "No media found" | "No clips to import. Allow storage access in Settings." |
| Pro banner | "Upgrade to Pro" | "Remove the watermark and unlock premium effects" |
| Delete confirm | "Are you sure?" | "Delete this project? This cannot be undone." |
| Crash / error toast | "An error occurred" | "The editor hit a snag. Your project is safe. Close and reopen it." |

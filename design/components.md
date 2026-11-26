# Components: editor rebuild

Built on an accessible base (RN: Reanimated + a focus ring; primitives kept
minimal). Every state the recon saw, plus the ones it should have
(focus-visible, disabled, loading, error, empty). Tokens come from
`tokens.json`; replica-brand only swaps the accent values.

## Tool rail
variants: vertical icon rail
states: default, active (accent bg, on-accent icon), disabled
tokens: icon 20px, hit target 44px, radius md, bg surface, text text
used on: S03, S04
a11y: each tool is a real button with a label; active is announced.

## Clip block (timeline)
variants: video, photo, audio, text, effect, transition
states: default, selected (accent ring), trimmed (in/out handles), keyframed
 (diamond marker), disabled (locked layer)
tokens: bg clip-<kind>, border border, radius sm, height 40px, font xs
used on: S04
a11y: clip name + range announced; select on tap.

## Layer row
variants: add, reorder, lock, mute, hide, delete
states: default, active, locked (icon), muted
tokens: height 36px, padding sp-2, text sm, icon 16px
used on: S04
a11y: reorder via up/down + handle; lock/mute/hide are toggle buttons.

## Transform handles (canvas)
variants: scale (corners), rotate (top), position (drag), lock-aspect
states: default, dragging, snapped
tokens: handle 12px square, border accent, bg surface-raised
used on: S03
a11y: numeric entry fallback (a small popover) so it is not gesture-only.

## Picker sheet (bottom)
variants: effects, transitions, fonts, media, colors
states: open, closing, empty
tokens: bg surface, radius lg (top), shadow pop, min height 48%
used on: S05, S07, S08
a11y: focus moves into the sheet; Esc / swipe-down closes; labelled.

## Waveform view
variants: static, scrub
states: idle, playing, muted
tokens: bg surface-raised, line clip-audio, height 56px, radius sm
used on: S06
a11y: drag-to-scrub has a slider role with a time readout.

## Keyframe graph
variants: presets, custom curve
states: idle, editing
tokens: grid border, curve accent, keyframe dot 8px, bg surface
used on: S10
a11y: each keyframe is a labelled slider row (not only the graph).

## Progress bar
variants: import, encode, save
states: running (determinate/indeterminate), done (success), error (danger)
tokens: height 4px, track border, fill accent, radius pill
used on: S02, S11
a11y: aria-valuenow percent; error message announced.

## Toast
variants: info, success, error
states: transient
tokens: bg surface-raised, text sm, left-border by kind, radius md
used on: all
a11y: role status / alert; auto-dismiss.

## Modal dialog
variants: delete confirm, storage warning
states: open, confirm/cancel
tokens: bg surface-raised, radius lg, shadow pop, title lg
used on: all
a11y: focus trap, Esc cancels, labelled by title.

## Pro / upgrade banner
variants: free (watermark note), pro (no watermark)
states: dismissed, shown
tokens: bg surface, border, text sm, accent icon, radius md
used on: S11, S13
a11y: skippable; not a trap; links to S13.

## Button
variants: primary, secondary, ghost, danger
sizes: sm 32px, md 40px, lg 48px
states: default, press, focus-visible (2px ring accent), disabled, loading
tokens: bg accent / surface-raised / transparent, text on-accent / text / accent,
 radius md, font sm/600
a11y: real button, visible focus, loading keeps the label for screen readers.
used on: S02, S07, S09, S11, S12

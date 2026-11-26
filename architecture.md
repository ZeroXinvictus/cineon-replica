# Architecture: a rebuild of Alight Motion's core editing loop

Rebuilds the functionality and UX flow, clean-room. Not the original's code,
effects library, AI models, accounts, or billing.

## Stack

| layer | choice | why |
| --- | --- | --- |
| mobile | Expo (React Native) + TypeScript | the user's chosen target; managed, cross-platform, fast to ship |
| state | Zustand (timeline/layer tree) + React context | one predictable store for the editor graph; no Redux ceremony |
| animation | react-native-reanimated (worklets) | keyframe interpolation on the UI thread; offloads from JS |
| media preview | native compositor (OpenGL/Metal) behind a small RN wrapper | real-time multi-layer compositing can't run on the JS thread |
| video/audio encode | ffmpeg (Expo native module, or ffmpeg-kit on Android) | on-device MP4/GIF/PNG-seq export; no server round-trip |
| media import | expo-media-library + camera | read gallery/camera; the app already owns the files |
| database (server) | Postgres on Supabase | managed, cheap at zero users, built-in storage + auth |
| ORM | Drizzle | typed, no codegen, small |
| auth | Supabase Auth (email + Google) | managed, RLS, social sign-in |
| files | Supabase Storage (media + exports) | co-located with Postgres, signed URLs |
| jobs | Inngest | encode queue, sync merge, cleanup |
| hosting | Vercel (BFF) + Supabase (data) | BFF thin; data lives in Supabase |
| realtime | Supabase Realtime (project sync) | optional, milestone 4 |

One database. No microservices. The clone needs the original's features, not
its architecture. Most editing is offline on-device; the server is thin.

## Schema

Tables: 7. Access rules: Postgres row-level security on Supabase — every
user-owned table carries `user_id` and an RLS policy `user_id = auth.uid()`.
The project graph (project→layer→clip→effect→keyframe) lives as a JSONB
document on `projects.document` so the whole editor state syncs atomically;
media and export artifacts stay as rows + storage objects.

See `replica/schema.sql`.

Key decisions:
- `projects.document jsonb` holds the layer/clip/keyframe tree. This matches
  how the app actually works (a project is one document) and keeps the
  timeline graph in a single atomic write. Consequence: no per-clip rows, so
  no per-clip RLS — the document is protected as a whole.
- `media_items` rows map to storage objects; the document references
  `media_item_id`, not raw URIs, so sync can re-sign URLs.
- Export status is a check constraint, not a default.
- Money: this rebuild ships ad-free, so no subscription tables in the
  schema; `users.is_pro` is a boolean flag for the rebrand/Pro moment.

## API

BFF (Supabase is reached directly by the app for auth/storage/data; the BFF
only orchestrates server-side jobs). One row per flow from the recon map.

| method path | does | who | input | output | flow |
| --- | --- | --- | --- | --- | --- |
| POST /v1/projects | create empty project | signed-in user | name,res,fps,duration | project | F01 |
| POST /v1/projects/{id}/document | save editor document (upsert) | owner | document jsonb, rev | 200 + rev | F02–F05 |
| GET /v1/projects/{id} | fetch project + document + media | owner | — | project | F01,open |
| POST /v1/media | register imported media (object key) | owner | uri, kind, width,height,duration | media_item | F01 |
| POST /v1/export-queue | enqueue an encode job | owner | project_id, format,res,fps | export_job id | F06 |
| GET /v1/exports/{id} | poll export status / signed URL | owner | — | status,url | F06 |
| POST /v1/projects/{id}/package | produce shareable project package | owner | — | signed zip url | share |

Webhooks in: none needed (no external providers in core loop).
Webhooks out: Inngest step-completion for export jobs (optional).
Jobs (Inngest):
- `export.render` — on enqueue: pull media from storage, run ffmpeg encode,
  write result to storage, mark `done`/`failed`. (Device export bypasses
  this; the queue is for large/4K or cross-device.)
- `export.cleanup` — daily: delete storage objects for failed/expired
  exports.
- `project.gc` — weekly: drop 30-day-old unsynced scratch projects.

## The parts that bite

- Offline is the core: timeline editing and preview must work with zero
  network. The document write is last-mile; local-first (SQLite/
  WatermelonDB as a local cache, sync on connect) is the real risk, not the
  API.
- Idempotency: document upserts carry a `rev` (optimistic version). A
  reconnect must not clobber a newer edit — `update … where rev = ?` so a
  stale write fails fast, not silently.
- Races: two devices same account, both editing. Last-write-wins is fine
  for v1; a true merge (CRDT, e.g. yjs over the document) is milestone 4.
  Document it as a known ceiling (`// ponytail: LWW, CRDT if multi-device
  merge matters`).
- File size: 4K clips are big; import streams and does not hold frames in
  JS memory. Encode runs in a native process, not on-device JS heap.
- Realtime preview: multi-layer compositing + motion blur must hit 30–60fps
  on mid-range phones; that is a GPU job, and the most likely place to
  crash (the #1 user complaint). Budget for it.
- Codec robustness: import must degrade gracefully on odd codecs/low-RAM
  devices (app needs ~1.5GB RAM); show a clear error, not a hang.
- Export watermark: free tier renders a watermark into the encode; Pro
  flags it off.
- GDPR: `users` + storage objects, delete cascade on account delete.

## Build order

1. **Vertical slice (proves the stack):** import one clip → show it on the
   canvas → export MP4. Ugly but end to end.
   - Screens S01, S02, S03, S11, S12. Tables: projects, media_items,
     export_jobs. Routes: POST /projects, POST /media, POST /export-queue,
     GET /exports/{id}.
2. **Must-haves (by area, from features.csv):** timeline multi-layer,
   split/trim/reorder (F02), transitions core set (F03), audio import +
   volume/fade/pan (F04), text layer (S07), MP4 export.
   - Screens S04–S07, S10 skipped (keyframe is should). Tables: + none new
     (all in document). Routes: + POST /projects/{id}/document.
3. **Should-haves:** keyframe + easing (S10), blend modes & masks (S09),
   speed control, effect browser subset, GIF/PNG-seq/still export,
   timeline zoom & scrub.
   - Screens S05, S08, S09, S10. Tables: none new.
4. **Could-haves + the fixes from replica-entrepreneur:** social share,
   project packages, vector shapes/camera objects; then the two fixes the
   reviews demand — **stability (no crashes)** and **ad-free by default**.
   - Screens S08, S12, S13. Tables: users.is_pro.

Next: `/replica-design` — rebuild the design system (dark editor chrome,
canvas, timeline) as tokens + component specs, original's look but a fresh
palette, with the WCAG contrast check.

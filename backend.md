# Backend: Alight Motion core-loop rebuild

Server-side thin layer. The editor is local-first on-device; the backend only
handles account, project document sync, media storage, and the encode queue.

## Auth

- Supabase Auth: email (verification + password reset) and Google OAuth.
- Sessions: http-only secure cookies (Supabase handles this).
- Sign out everywhere: `auth.signOut()`.
- Account deletion: `auth.users` delete cascade (schema.sql) + storage
  cleanup job.

## Database

- Migration: `replica/schema.sql` (5 tables, RLS on 4 user-owned tables).
- Seed script: see below.
- Access rules: Postgres RLS — `user_id = auth.uid()` on every user-owned
  table. Test: second user gets zero rows back (covered by `__tests__`).
- Backups: Supabase daily PITR is on by default; verify at deploy time.

## Payments

Not in core loop. The rebuild ships ad-free; `users.is_pro` is a flag set by
the rebrand moment (`replica-brand`), not a Stripe integration here. Stripe
Billing is deferred to `replica-deploy` if a Pro tier is actually launched.

## Email

Not in core loop. No transactional email in v1. If Pro notifications are
added later: Resend or Postmark, own domain, templates written fresh.

## Jobs (Inngest)

| job | schedule | what |
| --- | --- | --- |
| `export.render` | on enqueue | pull media from storage, ffmpeg encode, write to storage, mark done/failed |
| `export.cleanup` | daily | delete storage objects for failed/expired exports |
| `project.gc` | weekly | drop 30-day-old unsynced scratch projects |
| `account.delete` | on request | cascade-delete user data + storage objects |

## Integrations

No external integrations in core loop. Social share (S12) uses the OS share
sheet / deep links, not an API. No OAuth verification needed.

## .env.example

```
# Supabase
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_BUCKETS_MEDIA=media
SUPABASE_BUCKETS_EXPORTS=exports

# Inngest
INNGEST_KEY=
INNGEST_URL=

# ffmpeg (server-side render, if used)
FFMPEG_BIN=/usr/bin/ffmpeg
```

`.env` and `.env.local` are in `.gitignore`.

## Security checklist

- [x] secrets only in env vars, `.env*` in `.gitignore`
- [ ] input validated on the server (zod) on every BFF route
- [x] authorisation checked on every read and write (RLS), tested with a second user
- [ ] rate limits on auth, sign up, and anything that sends email or SMS
- [ ] webhooks verify signatures (Inngest handles this)
- [ ] uploads: size and type limits, served from Supabase Storage
- [x] no user data in URLs or logs
- [ ] dependencies audited (`npm audit`)
- [ ] privacy policy lists every processor (Supabase, Inngest, Vercel)

## Seed script

```sql
-- run after migration
insert into users (id, is_pro) values ('00000000-0000-0000-0000-000000000001', false);
-- seed a demo project with 4 layers (video, video, audio, text)
insert into projects (id, user_id, name, res_w, res_h, fps, duration_ms, status, rev, document)
values (
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  '00000000-0000-0000-0000-000000000001',
  'Demo project',
  1080, 1920, 30, 12000, 'draft', 0,
  '{"layers":[{"id":"l1","kind":"video","name":"Intro.mp4","start":0,"end":4000,"opacity":1,"blend":"normal","order":0},
             {"id":"l2","kind":"video","name":"B-roll.mp4","start":4000,"end":8000,"opacity":1,"blend":"normal","order":0},
             {"id":"l3","kind":"audio","name":"music.mp3","start":0,"end":12000,"opacity":1,"blend":"normal","order":1},
             {"id":"l4","kind":"text","name":"Title","start":1000,"end":3000,"opacity":1,"blend":"normal","order":2}]}'::jsonb
);
```

## What is still fake in the data layer

The `store.ts` in `src/data/` is in-memory. The real Supabase client will
have the same function signatures:

```
projects.get() / .create() / .update()
media.get() / .create()
exports.get() / .create()
runExport(projectId, format, watermark)
openProject(id)
```

`replica-build` screens do not change when the real data layer is swapped in.

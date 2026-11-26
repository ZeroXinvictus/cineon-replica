# Deploy: Cineon

Run: 2026-11-26

## Preflight results

| check | result |
| --- | --- |
| e2e test | PASS — core loop + 13 screens render all recon states |
| feature parity | PASS — 100/100, 12/12 must-haves done |
| brand sweep | PASS — clean, no original name/domain/colour in clone/ |
| listing check | PASS — 0 errors, 1 warning ("free" claim, backed up by free tier) |
| contrast check | PASS — 0 AA failures on the teal palette |
| open S1/S2 bugs | NONE |

**All preflight gates pass. The clone is shippable on features.**

What is not yet done and blocks the store review:
- [x] Expo project assembled — `clone/` is a runnable Expo app:
  `package.json` (Expo 58 / RN 0.88 / React 19.3), `App.tsx` (S01–S13
  navigation wired to the screen builders + data layer), `tsconfig.json`,
  `app.json`. `tsc --noEmit` clean; `expo export --platform android` bundles
  593 modules to Hermes bytecode. Run: `npx expo start` on a device.
- [x] Render/encode pipeline — DONE (`clone/src/render/compositor.js` +
  `export.js`), verified headless: layer tree → PPM frames → ffmpeg MP4.
- [x] Original reference screenshots — DONE (`replica/screens/ref-01..08.png`
  from the public Play listing).
- [x] Clone editor screens rendered — DONE (`replica/clone-screens/S01..S08.png`).
- [x] Layout diff tool verified — DONE (`replica/diffs/S01..S08.png` + README).
- [ ] Marketing-vs-functional diff gap: the original side is the marketing
  strip, not S01–S13. Capture the original's actual screens for a real
  layout number (see `replica/diffs/README.md`).
- [ ] On-device GL compositor swap-in (no emulator/AVD/SDK-platform in this
  environment — `adb` present but no runnable device).
- [ ] Live Supabase instance (RLS second-user test).
- [ ] Privacy policy + ToS pages live; account deletion verified.

These are the remaining `replica-build` native + manual-capture items. The
deploy checklist below assumes they are done.

## Step 2: production services

The user creates and signs into all of these. Claude writes the config;
the user does the account steps.

- [ ] Separate production Supabase project (never the dev one)
- [ ] Backups on (Supabase PITR, verify enabled)
- [ ] Migrations run by the deploy pipeline, not by hand
- [ ] Env vars in production (see `.env.example`), live keys only here
- [ ] Stripe live mode: recreate products (Pro monthly + annual),
      add webhook endpoint + signing secret, test one real purchase, refund it
- [ ] Google OAuth: add production domain to redirect URIs + authorised origins
- [ ] Email: if Pro notifications added later, verify the sending domain

## Step 3: host + domain

Host: Vercel (BFF) + Supabase (data). Connect the repo so `main` deploys.

Domain: `cineon.app` (or `.video`). The user buys it at any registrar.

| record | name | value |
| --- | --- | --- |
| A | @ | Vercel apex IP (shown in Vercel domain settings) |
| CNAME | www | `cname.vercel-dns.com` |
| TXT | @ | Vercel verification value (if asked) |

Pick canonical host: `cineon.app`. Redirect `www.cineon.app` to `cineon.app`.
HTTPS is automatic on Vercel. Verify after DNS propagates.

## Step 4: watch it

- [ ] Sentry (self-hosted) live, crash reports enabled
- [ ] Uptime check on `cineon.app` (home + `/api/health`)
- [ ] Analytics: Plausible (no cookie banner)
- [ ] Alert: Sentry → user's email + phone on error rate spike
- [ ] Do the core flow (import → split → export) on the live site + phone
- [ ] Ask 2 beta users to do the same flow on their phones

## Step 5: mobile (Expo)

The user owns the developer accounts:
- Apple: $99/yr (App Store Connect)
- Google: $25 once (Play Console)

```
npx expo prebuild
npx eas build --platform android --profile production
npx eas build --platform ios --profile production
npx eas submit --platform android --path build/android/app-release.aab
npx eas submit --platform ios --path build/ios/App.ipa
```

TestFlight + Play internal testing first. Review notes: use the listing
from `replica/launch/listing.json`. Provide a demo account to the reviewer.

## What to watch in the first week

| thing | threshold |
| --- | --- |
| crash rate (Sentry) | < 1% of sessions |
| export success rate | > 95% |
| time to first export (new user) | < 5 min |
| store review rejections | 0 (fix the "free" claim if Apple pushes back) |
| refund rate | < 2% |

# Pricing: Cineon

Run: 2026-11-26

## Original's public pricing

Alight Motion: free with watermark + ads. Pro subscription:
$7.99/mo or $49.99/yr (as read 2026-11-26 from Google Play listing).

| source | URL | date read |
| --- | --- | --- |
| Google Play listing | https://play.google.com/store/apps/details?id=com.alightcreative.motion | 2026-11-26 |

## What reviewers said about price

From `feedback.md`: 1/10 reviews (10%) mention price/paywall. The complaint
is not the price level — it is that the ad-free option costs money when the
user "can't afford it". The fix is a genuinely ad-free free tier, not a
cheaper subscription.

## Model

- Free tier: no ads, no watermark on MP4. This is the fix.
- Pro: one flat price. No per-seat. Monthly or annual (annual = 2 months
  free).
- Three tiers max: Free, Pro, Pro Annual.

## Tiers

| tier | who | price |
| --- | --- | --- |
| Free | casual editor, one project at a time | $0 |
| Pro | serious editor, removes watermark on all formats + premium effects | $4.99/mo |
| Pro Annual | same, better value | $39.99/yr (≈$3.33/mo) |

## Billing fixes (from the product, not the pricing page)

- [ ] One-click cancel. No "call this number" dark pattern.
- [ ] Clear renewal email 3 days before the next charge.
- [ ] No surprise per-seat jumps.
- [ ] Refund window: 14 days, no questions.

## Stripe products to create (user creates the accounts)

| product | prices |
| --- | --- |
| Cineon Pro (monthly) | $4.99 USD |
| Cineon Pro (annual) | $39.99 USD |

Test mode first. Live keys only at `replica-deploy`.

# Go-live runbook (`gamr.africa`)

Follow these steps in order when cutting `gamr.africa` over to this Vercel project. **Do not remove the old site's DNS records until all checks below pass.**

## 1. Confirm pre-launch TODOs are filled in

Before deploying to production, verify that every intentional placeholder has been replaced with approved copy:

- `src/config/legal.ts`: `entityName` (`Gamr Tech Solutions Limited`), `rcNumber` (`RC 1818488`), and `dataProtectionEmail` (`info@gamr.africa`) are set; `registeredAddress` (`15 Sobo Arobiodu Street, GRA, Ikeja, Lagos, Nigeria`) reflects the strongest company record. Keep `LEGAL_REVIEW_PENDING = true` until Eniola/legal confirms `registeredAddress` against the CAC status report and approves the final retention policy; then set `LEGAL_REVIEW_PENDING = false` to clear `"Draft for legal review"` on `/privacy` and `/terms`.
- `src/config/stats.ts`: `"Cumulative company-reported Gamr programme records, through 2026"`.
- `lib/stories.ts`: both case studies (`spotify-gamr-music-meets-gaming` and `prime-hydration-nigeria-launch`) label results as company-reported and document the exact scope and gaps from Gamr’s published recaps. Update if Damilola Pedro / campaign owners supply underlying exports later.
- `app/contact/page.tsx`: phone row omitted (`+234 905 570 2309` unconfirmed; `+234 813 054 8142` is Joyce Ufiobor's Partnerships contact only). Add a general line later only if Operations approves one.
- Run `pnpm link-check` after building and confirm zero unresolved `TODO`s, broken links, or missing anchors.

## 2. Attach `gamr.africa` (apex and `www`) to this Vercel project

1. In the Vercel dashboard, open this project → **Settings → Domains**.
2. Add both:
   - `gamr.africa` (apex domain)
   - `www.gamr.africa`
3. Choose the canonical redirect behaviour in Vercel (e.g. redirect `www.gamr.africa` → `gamr.africa`, matching `NEXT_PUBLIC_SITE_URL=https://gamr.africa`).
4. At your DNS provider, create/update the `A` / `ALIAS` (for `gamr.africa`) and `CNAME` (for `www`) records to the values shown by Vercel, and wait for Vercel to verify DNS and issue the TLS certificate.

## 3. Set Production environment variables in Vercel

In **Project → Settings → Environment Variables** (scoped to **Production**):

| Variable | Value / Notes |
|---|---|
| `RESEND_API_KEY` | Production Resend API key |
| `MAIL_FROM` | Verified sender, e.g. `Gamr website <website@gamr.africa>` |
| `ROUTE_PUBLISHING` | Inbox for game pitches (confirm with Seyi / Eniola & Publishing owner) |
| `ROUTE_BRANDS` | Inbox for brand briefs and sponsorships (confirm with Damilola / Partnerships) |
| `ROUTE_LAB` | Inbox for Lab enquiries, partnerships and talent hiring (confirm with Sunday Afariogun / Gamr Lab) |
| `ROUTE_PRESS` | Inbox for press enquiries (confirm with Eniola / Partnerships) |
| `ROUTE_CAREERS` | Inbox for careers (confirm with Operations / HR) |
| `ROUTE_DEFAULT` | Fallback inbox (`info@gamr.africa` is recorded; confirm technical fallback with Seyi) |
| `NEXT_PUBLIC_SITE_URL` | `https://gamr.africa` |

> [!IMPORTANT]
> Vercel sets `VERCEL_ENV="production"` automatically on production deployments. `app/layout.tsx` and `app/robots.ts` emit `noindex` / `Disallow: /` whenever `VERCEL_ENV !== "production"`, so preview deployments stay unindexed while production deployments at `gamr.africa` are crawlable.

Trigger a fresh **Production** deploy from `main` after setting the variables, then verify:
- `https://gamr.africa/robots.txt` allows `/` (with `Disallow: /api/`) and lists `Sitemap: https://gamr.africa/sitemap.xml`.
- Page source on `https://gamr.africa/` has `<link rel="canonical" href="https://gamr.africa">` and **no** `<meta name="robots" content="noindex" ...>`.

## 4. Verify the Resend domain

1. In Resend → **Domains**, confirm `gamr.africa` shows **Verified** (SPF, DKIM, and optional DMARC DNS records intact after DNS updates).
2. Run a live smoke test from `https://gamr.africa/contact` and confirm:
   - The routed team inbox receives the enquiry email.
   - The external submitter receives the confirmation email from `MAIL_FROM`.
   - Follow `docs/forms-testing.md` for full route and attachment verification if needed.

## 5. Check old-site permanent redirects (`SPEC.md` §4)

Every legacy path listed in `reference-kit/SPEC.md` §4 is configured as a permanent redirect in `next.config.ts`. Verify each one returns `308`/`301` to the right destination:

```bash
for path in \
  /gamrlab \
  /gamr-lab \
  /team \
  /vision \
  /mission \
  /why-now \
  /assets \
  /privacy-policy \
  /terms-of-service \
  /blog \
  /blogs \
  /gamrtag \
  /esports \
  /creators \
  /case-studies
do
  echo "=== $path ==="
  curl -sI "https://gamr.africa${path}" | grep -iE "^(HTTP/|location:)"
done
```

Expected destinations:
- `/gamrlab`, `/gamr-lab` → `/lab`
- `/team`, `/vision`, `/mission`, `/why-now`, `/assets` → `/company`
- `/privacy-policy` → `/privacy`
- `/terms-of-service` → `/terms`
- `/blog`, `/blogs` → `/insights`
- `/gamrtag` → `/for-brands`
- `/esports`, `/creators`, `/case-studies` → `/for-brands#work`

## 6. Clean up old site DNS

Only after HTTPS, `robots.txt`, canonicals, Resend delivery, and all redirects above pass on `https://gamr.africa`:
1. Remove any leftover DNS records pointing at the old hosting provider (old `A`/`AAAA`/`CNAME` records or old verification records no longer needed—keep MX, SPF, DKIM, and DMARC records for email).
2. Decommission or archive the old hosting service.

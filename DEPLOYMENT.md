# Deploying Quick Chic for free

This app is two independent services plus two managed data stores, each hosted on
its own free tier. Nothing here needs a credit card.

```
Vercel (Next.js storefront + admin)
   │  NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SUPABASE_URL
   ▼
Render (NestJS API, Docker)
   │                     │
   ▼                     ▼
Neon (Postgres)     Supabase Storage (images)
```

Deploy in this order — **the backend must exist before the frontend build runs**,
because the storefront's `/collections` page is statically generated at build time
and needs a live API to fetch categories/products from.

1. Neon (database)
2. Supabase Storage (image storage)
3. Render (backend API) — needs #1 and #2's credentials
4. Vercel (frontend) — needs #3's URL and Supabase's project URL
5. Point Render's CORS back at the Vercel URL

---

## 0. Prerequisites

- A GitHub account with this repo pushed (see step 1).
- Free accounts on [neon.tech](https://neon.tech), [supabase.com](https://supabase.com),
  [render.com](https://render.com), and [vercel.com](https://vercel.com) — sign up
  with GitHub on all four to skip separate passwords.

---

## 1. Push the repo to GitHub

```bash
# from the repo root
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin master
```

(If you don't have a GitHub repo yet, create an empty one first at
github.com/new — don't initialize it with a README, or the push will conflict.)

---

## 2. Neon — free Postgres

1. New Project → any name/region.
2. On the project dashboard, copy the **pooled** connection string (it has
   `-pooler` in the hostname — this matters, Render's free tier opens/closes
   connections often and the pooled endpoint handles that far better).
3. Save it — this is your `DATABASE_URL` for step 4. It already includes
   `?sslmode=require`, which Prisma needs against Neon.

---

## 3. Supabase Storage — free image storage

Supabase's free tier includes 1GB of Storage with a generous CDN cache, no
credit card required. We only use the Storage product here — the project's
built-in Postgres database goes unused since Neon already covers step 2.

1. Sign up at supabase.com → **New Project** → any name, a database
   password (unused by this app, but required to create the project), and a
   region.
2. Once the project finishes provisioning, go to **Storage** in the sidebar
   → **New bucket** → name it (e.g. `quickchic-images`) → toggle **Public
   bucket** on (product photos need to be publicly readable) → Create. This
   is `SUPABASE_STORAGE_BUCKET`.
3. Go to **Project Settings → API**. Copy the **Project URL** — this is
   `SUPABASE_URL`.
4. On the same page, copy the **service_role** secret key (under "Project
   API keys" — reveal it first) — this is `SUPABASE_SERVICE_ROLE_KEY`. This
   key bypasses Row Level Security, so it's used server-side only (by
   Render) and must never be shipped to the frontend.
5. Save all three values — they're the `SUPABASE_*` vars for step 4, and
   `SUPABASE_URL` is also `NEXT_PUBLIC_SUPABASE_URL` for step 6.

---

## 4. Render — free backend web service

1. New → Web Service → connect your GitHub repo.
2. **Root Directory**: `backend`
3. **Runtime**: Docker (Render detects `backend/Dockerfile` automatically).
4. **Instance Type**: Free.
5. **Health Check Path**: `/health`
6. **Environment variables** (Environment tab):

   | Key | Value |
   |---|---|
   | `DATABASE_URL` | the Neon pooled connection string from step 2 |
   | `JWT_SECRET` | a long random string — generate one with `openssl rand -base64 48` |
   | `JWT_EXPIRES_IN` | `12h` |
   | `ADMIN_EMAIL` | the email you'll log into `/admin` with |
   | `ADMIN_PASSWORD` | a strong password (min 8 chars) |
   | `CORS_ORIGIN` | `http://localhost:3000` for now — you'll update this in step 7 |
   | `SUPABASE_URL` | from step 3 (the Project URL, no trailing slash) |
   | `SUPABASE_SERVICE_ROLE_KEY` | from step 3 |
   | `SUPABASE_STORAGE_BUCKET` | from step 3 |

   (`PORT` and `UPLOAD_MAX_FILE_SIZE_BYTES` have safe defaults — no need to set them.)

7. Create Web Service. Render builds the Docker image and runs
   `npx prisma migrate deploy && node dist/main` — this applies all migrations
   to the fresh Neon database automatically.
8. Once live, note the URL — something like `https://quickchic-api.onrender.com`.
   Confirm it works: visit `https://<your-service>.onrender.com/health` → should
   return `{"status":"ok"}`. Swagger docs are at `/docs`.

---

## 5. Seed the admin user (once)

The database has no products/categories/admin yet. Render's dashboard has a
**Shell** tab on your web service — open it and run:

```bash
npx prisma db seed
```

This creates the one Admin row (from `ADMIN_EMAIL`/`ADMIN_PASSWORD`), the
`SiteSettings` singleton, and starter categories/products. It's safe to re-run —
the seed script skips anything that already exists.

---

## 6. Vercel — free frontend hosting

1. Import the same GitHub repo as a new Project.
2. **Root Directory**: leave as the repo root (Vercel only builds the Next.js
   app at the root; `backend/` is excluded via `tsconfig.json` and ignored).
3. Framework Preset: Next.js (auto-detected).
4. **Environment Variables**:
   - `NEXT_PUBLIC_API_URL` = the Render URL from step 4 (e.g.
     `https://quickchic-api.onrender.com`, no trailing slash). Required — the
     build fails loudly if it's missing, rather than silently shipping a
     broken site.
   - `NEXT_PUBLIC_SUPABASE_URL` = the same Project URL from step 3, no
     trailing slash. Without this, product/hero images will fail to load
     with a `next/image` "hostname not configured" error.
5. Deploy. Note the resulting URL, e.g. `https://quickchic.vercel.app`.

---

## 7. Close the loop: update CORS

Back in Render → your service → Environment → set:

```
CORS_ORIGIN=https://quickchic.vercel.app
```

(Comma-separate multiple origins if you later add a custom domain or `www`
alias, e.g. `https://quickchic.com,https://www.quickchic.com`.) Save — Render
redeploys automatically.

---

## 8. Verify end-to-end

- Open the Vercel URL — browse categories and products, confirm images load
  (they'll be served from your Supabase project's Storage URL).
- Go to `/admin`, log in with `ADMIN_EMAIL`/`ADMIN_PASSWORD`.
- Upload a product image — confirm it appears both in the admin UI and in
  your bucket's object list on the Supabase dashboard, and shows up on
  the live storefront.

---

## 9. Optional: custom domain

Both Vercel and Render support free custom domains (you only pay for the
domain itself, if you don't already own one). Add it in each dashboard's
Domains tab, update DNS per their instructions, then add the new domain to
`CORS_ORIGIN` on Render (step 7).

---

## Free-tier limits, honestly

- **Render free web services spin down after ~15 minutes idle.** The first
  request after idle takes roughly 30–50 seconds to wake back up. Fine for a
  low-traffic showroom site; noticeable if a customer is the one waking it.
- **Neon free tier autosuspends compute** after inactivity too, with a similar
  brief wake delay on the next query — usually overlaps with Render's own
  wake-up, not a second wait.
- **Supabase's free tier** (1GB Storage, 2GB egress/month, plus the project
  itself pausing after 1 week of total inactivity) is plenty for a small
  product catalog — just note that if the whole Supabase project pauses,
  you'll need to un-pause it from the dashboard before images load again.
- None of these require a credit card to start. If the cold-start delay ever
  becomes a real problem, the fix is a paid "always on" tier on Render — no
  code changes needed either way.

---

## Troubleshooting

- **Vercel build fails with "NEXT_PUBLIC_API_URL is not set"** — you skipped
  step 6.4, or the Render backend isn't deployed yet. Deploy the backend first.
- **Vercel build fails prerendering `/collections`** — the Render backend is
  deployed but not reachable (still building, crashed, or wrong URL). Check
  `https://<your-service>.onrender.com/health` directly first.
- **Images don't load / `next/image` hostname error** — confirm
  `NEXT_PUBLIC_SUPABASE_URL` is set on Vercel and matches your Supabase
  project's URL exactly (`next.config.ts` only whitelists that hostname if
  the env var is set at build time), and that the bucket is set to public.
- **Admin login works but nothing loads (products/categories empty)** — you
  haven't run the seed step (step 5) yet.
- **CORS errors in the browser console on the public storefront** — `CORS_ORIGIN`
  on Render doesn't match the Vercel URL exactly (check for a stray trailing
  slash or `www` mismatch).

# Quick Chic Backend

A small NestJS + Prisma + PostgreSQL API for the Quick Chic catalog site.
There is no cart, checkout, or customer account system — visitors browse the
catalog and contact the seller on WhatsApp. This backend exists so an admin
can manage products, categories, images and the homepage copy without editing
frontend source.

## Stack

NestJS · PostgreSQL · Prisma · JWT auth · Swagger · Docker · class-validator · Multer

## Local development

The Docker Postgres service publishes on host port **5433**, not the default
5432 — this avoids clashing with a native Postgres install some machines
already have running there. `DATABASE_URL` in `.env.example` already points
at 5433; change it if you'd rather run your own Postgres instance.

```bash
cp .env.example .env        # then fill in JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
docker compose up -d postgres
npm install
npm run prisma:migrate      # creates the database schema
npm run prisma:seed         # seeds categories, demo products, site settings, the admin user
npm run start:dev
```

API runs on `http://localhost:3001`. Interactive docs at `http://localhost:3001/docs`.

## Full stack via Docker

```bash
cp .env.example .env
docker compose up -d --build
```

This starts Postgres and the API together. Run migrations/seed once against
the running stack the first time:

```bash
docker compose exec api npx prisma migrate deploy
docker compose exec api npx prisma db seed
```

## Authentication

There is exactly one admin account, created by the seed script from
`ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env` — there is no registration
endpoint. Log in via `POST /admin/auth/login` to get a JWT, then send it as
`Authorization: Bearer <token>` on every `/admin/*` route.

## Public endpoints (no auth)

- `GET /categories`
- `GET /products` — supports `page`, `limit`, `search`, `category` (slug), `featured`
- `GET /products/:id`
- `GET /featured-products`
- `GET /site-settings`

## Admin endpoints (JWT required)

- `POST /admin/auth/login`, `POST /admin/auth/change-password`
- `GET/POST /admin/categories`, `PATCH/DELETE /admin/categories/:id`
- `GET /admin/products`, `GET /admin/products/:id` (includes inactive products)
- `POST/PATCH/DELETE /admin/products(/:id)`
- `POST /admin/products/:id/images` (multipart, field `file`)
- `DELETE /admin/products/:id/images/:imageId`
- `PATCH /admin/products/:id/images/reorder` (`{ "order": ["imgId1", "imgId2", ...] }`)
- `PATCH /admin/site-settings`, `POST /admin/site-settings/hero-image` (multipart, field `file`)

Full request/response shapes are in Swagger at `/docs`.

## Notes

- Products are soft-deleted (`deletedAt`), never hard-removed.
- A category can't be deleted while it still has active products (`409`).
- Uploaded images are served statically from `/uploads/...` and persisted in
  the `uploads/` folder (or the `uploads_data` Docker volume).

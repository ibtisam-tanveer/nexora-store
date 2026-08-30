# Nexora

Self-hosted electronics store for Pakistan (PKR) — **Nexora** — built on Medusa v2 (backend + admin) and a Next.js storefront. Official warranty, Cash on Delivery, and nationwide shipping, with mobiles, laptops, TVs, appliances, audio, and accessories catalogs.

## Stack

- **Backend + Admin:** Medusa v2 (`apps/backend`) — admin at `/app`
- **Storefront:** Next.js App Router (`apps/storefront`)
- **Database:** PostgreSQL
- **Cache / events:** Redis
- **Payments:** Cash on Delivery (built-in) + Stripe (optional, when `STRIPE_API_KEY` is set)
- **Email:** Resend notification provider (logs to console if no API key)

## Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL 16+
- Redis 7+

Docker is optional. A [`docker-compose.yml`](./docker-compose.yml) is included for Postgres + Redis (and an optional Medusa profile). This machine can also use local Homebrew Postgres/Redis.

## Local setup

1. Copy env templates:

   ```bash
   cp .env.example apps/backend/.env   # or edit apps/backend/.env directly
   # Storefront: apps/storefront/.env.local
   ```

2. Create the database (if needed):

   ```bash
   createdb medusa_store
   ```

3. Install and migrate (seed runs as a migration script):

   ```bash
   pnpm install
   cd apps/backend && pnpm exec medusa db:migrate
   ```

4. Create an admin user:

   ```bash
   cd apps/backend
   pnpm exec medusa user -e admin@nexora.local -p 'YourPassword'
   ```

5. Put the publishable API key from the seed log into `apps/storefront/.env.local` as `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` (or copy it from Admin → Settings → API Key Management).

6. Start services:

   ```bash
   # from repo root
   pnpm backend:dev      # http://localhost:9000  — Admin: http://localhost:9000/app
   pnpm storefront:dev   # http://localhost:8000  — Store: http://localhost:8000/pk
   ```

### Docker (Postgres + Redis only)

```bash
docker compose up -d postgres redis
```

Point `DATABASE_URL` / `REDIS_URL` at the compose services (see `.env.example`).

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `DATABASE_URL` | backend | Postgres connection |
| `REDIS_URL` | backend | Sessions, event bus, cache |
| `JWT_SECRET` / `COOKIE_SECRET` | backend | Auth secrets |
| `STORE_CORS` / `ADMIN_CORS` / `AUTH_CORS` | backend | CORS |
| `STRIPE_API_KEY` / `STRIPE_WEBHOOK_SECRET` | backend | Optional card payments |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` | backend | Order emails |
| `NEXT_PUBLIC_MEDUSA_BACKEND_URL` | storefront | API URL |
| `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` | storefront | Store API key |
| `NEXT_PUBLIC_DEFAULT_REGION` | storefront | `pk` |
| `NEXT_PUBLIC_STRIPE_KEY` | storefront | Stripe publishable key |
| `NEXT_PUBLIC_BASE_URL` | storefront | Absolute URLs / SEO |

## Seeded data

- Region: **Pakistan**, currency **PKR**, **18% GST**
- Electronics catalog: **mobiles, laptops, TVs, appliances, audio, accessories**
- Shipping: Standard / Express (PKR)
- Payment: **Cash on Delivery** (`pp_system_default`)
- Coupon: **WELCOME10** (10% off)

## Production deployment (not yet live)

1. Provision a Hetzner VPS (EU or nearest), install Docker.
2. Run `docker compose up -d postgres redis` and deploy the Medusa backend (compose `medusa` profile or a process manager).
3. Put Caddy/Nginx in front with TLS for `api.` / `admin.` hosts.
4. Deploy the storefront to **Vercel**; set production env vars.
5. Add live Stripe keys if using cards; keep COD enabled for local checkout.
6. Schedule daily Postgres dumps (retain ≥7 days) and basic uptime checks.

Do not commit real secrets. Use `.env` / Vercel / host secrets managers only.

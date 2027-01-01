# SL KAZE GAMING HUB

A premium, futuristic gaming platform for **SL KAZE** — Sri Lanka's gaming brand and YouTube channel.
Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4** and **PostgreSQL via Drizzle ORM**.

## Features

- **Cinematic homepage** — animated boot/intro logo screen, neon hero, mouse-following light, canvas particle field, 3D tilt cards, glassmorphism and gradient animation.
- **Full game catalog** — PC, Mobile, Browser, 3D and 2D categories with live search, category filters, sorting and rich game detail pages.
- **Playable arcade demo** — "Neon Kite", a canvas mini-game that runs right in the browser on the homepage and on game pages.
- **SL KAZE YouTube integration** — click-to-load embeds of real channel videos, channel banner, subscribe and social links.
- **Owner-only admin dashboard** (`/admin`) — upload/edit/delete games, upload media to storage, add channel videos and manage contact messages.
- **Secure authentication** — HTTP-only, HMAC-signed session cookie (7 days) + owner password. Every admin API route re-checks the session; the service-role key never reaches the browser.
- **Contact form** — validated messages stored in PostgreSQL and readable in the admin inbox.
- **Responsive** — phones, tablets and desktops, with `prefers-reduced-motion` support.

## Fonts

Orbitron 900 (headings/logo), Rajdhani 700 (nav/buttons), Oxanium 800 (game titles), Inter 400–600 (body) and Audiowide (special animated text).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (required) |
| `OWNER_PASSWORD` | Admin dashboard password (default: `slkaze-admin-2027`) |
| `ADMIN_SESSION_SECRET` | HMAC secret for admin sessions |
| `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` | **Optional** — enables Supabase Storage for uploads |
| `SUPABASE_BUCKET` | Storage bucket name (default: `slkaze-media`) |

### Supabase storage

`src/lib/storage.ts` is a server-only storage adapter. When `SUPABASE_URL` and
`SUPABASE_SERVICE_ROLE_KEY` are present, uploads go to Supabase Storage (a public bucket is created
automatically) and the service-role key stays on the server. Without those variables the adapter
falls back to local disk storage under `data/uploads`, streamed through `/api/media/[key]`.

## Getting started

```bash
npm install
npx drizzle-kit push        # create tables
psql "$DATABASE_URL" -f scripts/seed.sql   # optional initial catalog
npm run dev                 # or npm run build && npm start
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Animated homepage: hero, categories, featured games, search/filter, arcade demo, channel teaser |
| `/games` | Full catalog with search, category filters and sorting |
| `/games/[slug]` | Game detail page with metadata, download links and playable demo |
| `/channel` | SL KAZE YouTube channel section with embedded videos |
| `/contact` | Contact form + social links |
| `/admin` | Owner console (password protected) |
| `/api/games` | Public catalog API (`?q=`, `?category=`, `?limit=`) |
| `/api/contact` | Contact message endpoint |

## API (owner session required)

- `POST /api/admin/login` · `POST /api/admin/logout`
- `POST /api/admin/games` · `PATCH|DELETE /api/admin/games/[id]`
- `GET|POST /api/admin/upload` · `DELETE /api/admin/media/[id]`
- `GET|POST /api/admin/videos` · `DELETE /api/admin/videos/[id]`
- `GET|PATCH|DELETE /api/admin/messages`

## Notes

Download links for catalogued titles point to `/api/downloads/[slug]`, which generates a build
manifest. Paste a real file URL (or upload a build through the admin media library) to ship real
downloads. All demo content lives in the `games`, `channel_videos`, `media` and `messages` tables.

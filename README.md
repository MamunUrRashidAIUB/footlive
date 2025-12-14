# FootLive

Full‑stack Next.js app that displays football league standings and curated news. The frontend (React + Tailwind) lives alongside backend route handlers that proxy the external API‑Football service.

> Status: Ongoing work. Not yet production‑ready. See Roadmap below.

## Tech Stack

- Next.js 16 (`app/` router)
- React 19
- Tailwind CSS 4
- ESLint 9 with Next Core Web Vitals

## Project Structure

```
footlive/
├─ public/
│  └─ images/
├─ src/
│  └─ app/
│     ├─ globals.css
│     ├─ layout.js
│     ├─ page.js                 # Home → renders Standings
│     ├─ componets/              # Nav component (to be renamed → components)
│     │  └─ Nav.jsx
│     ├─ news/
│     │  └─ page.jsx             # News listing (server component)
│     ├─ standings/
│     │  └─ StandingsPage.jsx    # Standings (client component)
│     └─ api/                    # Backend route handlers
│        ├─ route.js             # Basic proxy to API-Football
│        ├─ leagues/route.js     # Leagues by season
│        ├─ news/route.js        # News feed
│        └─ standings/route.js   # Standings by league+season
├─ next.config.mjs
├─ eslint.config.mjs
├─ package.json
└─ README.md
```

## Features

- Live league standings by season and league
- Football news page with incremental revalidation
- Simple navigation header
- Full‑stack in one repo (frontend + backend APIs)

## Environment Variables

Create a `.env.local` file in the project root:

```
# Required: API‑Football (RapidAPI) key
API_FOOTBALL_KEY=your_api_key_here

# Optional: Used by the News page to compute base URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# On Vercel this may be set automatically
VERCEL_URL=your-deployment.vercel.app
```

## Local Development

1) Install dependencies

```bash
npm install
```

2) Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 in the browser.

## API Routes

All routes live under `/src/app/api/` and are handled by Next.js Route Handlers.

- `GET /api/leagues?season=2023` → list of leagues for a season
- `GET /api/standings?league=39&season=2023` → standings for league+season
- `GET /api/news` → news feed used by the News page
- `GET /api` → basic proxy to API‑Football (currently uses hardcoded league/season)

> Note: This project currently uses API‑Football (via RapidAPI). Ensure your plan supports the endpoints you call.

## Pages & Components

- Home: renders Standings from [src/app/page.js](src/app/page.js)
- Standings (client component): [src/app/standings/StandingsPage.jsx](src/app/standings/StandingsPage.jsx)
- News (server component): [src/app/news/page.jsx](src/app/news/page.jsx)
- Navigation: [src/app/componets/Nav.jsx](src/app/componets/Nav.jsx)

## Scripts

- `npm run dev` → start dev server
- `npm run build` → production build
- `npm run start` → start production server
- `npm run lint` → run ESLint

## Deployment

- Recommended: Vercel
- Set environment variables (`API_FOOTBALL_KEY`, and optionally `NEXT_PUBLIC_SITE_URL`)
- Use `npm run build` then `npm run start` for self‑hosting

## Roadmap / TODO

- Rename `src/app/componets/` → `src/app/components/`
- Validate and sanitize API query params, add rate limiting
- Remove hardcoded values in `/src/app/api/route.js`
- Improve error handling and user messaging in client components
- Add loading skeletons and better empty states
- Add caching (ISR/Route Handler caching) and pagination where applicable
- Add tests (unit for components and route handlers)
- Add logging/monitoring (e.g., Sentry) and request tracing
- Consider splitting backend later if multiple clients need the same API

## Contributing

Issues and PRs are welcome. Please run `npm run lint` before committing and keep changes focused.

## License

No license specified yet. Copyright belongs to the project owner.

# VERACA // Cyber Cafe

Premium cyberpunk website with **JSON database** (bookings, newsletter, events), and Instagram [@veraca.dz](https://www.instagram.com/veraca.dz/).

## Launch locally (one command)

```bash
npm install
npm run dev
```

- **Website:** http://localhost:5173  
- **API + database:** http://localhost:3001  
- **DB file:** `data/store.json` (created automatically)

## Production launch

```bash
npm run start
```

Opens **http://localhost:3001** — serves the built site **and** the API from one server.

Copy `.env.example` → `.env` and set `ADMIN_KEY` to protect booking exports in production.

## What saves to the database

| Action | Table |
|--------|--------|
| Book a seat | `bookings` |
| Newsletter signup | `newsletter` |
| Event registration | `event_registrations` |

View stats: `GET http://localhost:3001/api/stats`  
View bookings (with `ADMIN_KEY` header): `GET /api/bookings` + header `x-admin-key: your-secret`

## Instagram

All links point to **[@veraca.dz](https://www.instagram.com/veraca.dz/)** — edit `src/config/site.js` if needed.

## Deploy (Railway / Render / VPS)

1. Push repo to GitHub  
2. Set start command: `npm run start`  
3. Set `PORT` env var (platform provides it)  
4. Persist `data/` volume for `store.json`  

## 3D models

Drop `.glb` files in `public/models/` — auto-detected in dev.

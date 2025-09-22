LabelLift Mini Music Distribution Dashboard
==========================================

A responsive Next.js dashboard demonstrating routing, API routes, state management, and an attractive UI for a white-label music distribution platform.

Tech
- Next.js App Router
- Tailwind CSS
- React hooks (`useState`, `useEffect`, `useMemo`)

Getting Started
1. Install deps:
```bash
npm install
```
2. Run dev server:
```bash
npm run dev
```
3. Open `http://localhost:3000`

Pages
- `/login`: Mock auth (username + password), persists session in `localStorage`.
- `/dashboard`: Table of tracks with search and status filter. Data from `/api/tracks`.
- `/upload`: Form to create a new track (adds to mock store via POST `/api/tracks`).
- `/track/[id]`: Dynamic details page fetching from `/api/tracks/[id]`.

API
- `GET /api/tracks`: List tracks
- `POST /api/tracks`: Create track `{ title, artist, genre, releaseDate, status? }`
- `GET /api/tracks/:id`: Get track by id

Theme & UX
- Theme switcher (light/dark) stored in `localStorage`, smooth transitions, sticky header.
- Mobile-friendly table with horizontal scroll.

Notes
- Mock data and in-memory store in `app/api/tracks/data.ts`.
- Session is a simple `localStorage` flag (`sessionUser`). No real authentication.

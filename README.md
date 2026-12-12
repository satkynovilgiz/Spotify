# Spotify Clone

A full-stack Spotify-inspired music streaming app, built as a learning project. It has a React
frontend and an Express/MongoDB backend, with Clerk for authentication, Cloudinary for media
storage, and Socket.IO for realtime friend activity + direct messages.

> This is a personal/educational clone, not affiliated with or endorsed by Spotify.

## Features

- Browse featured, trending and "made for you" songs, and full albums
- Audio player with play/pause, skip, seek and volume
- Sign in with Clerk; your account syncs to the app's own database
- Realtime friend activity sidebar (who's online, what they're playing) over Socket.IO
- Direct messaging between users, persisted in MongoDB
- Admin dashboard (gated by `ADMIN_EMAIL`) to upload songs/albums to Cloudinary and manage the
  catalog

## Project layout

```
src/            Express backend (routes, controllers, models, sockets)
frontend/       React (Vite) frontend
```

## Prerequisites

- Node.js 20+
- A MongoDB connection string (e.g. a free MongoDB Atlas cluster)
- A [Clerk](https://clerk.com) application (publishable + secret key)
- A [Cloudinary](https://cloudinary.com) account (for storing uploaded audio/images)

## Setup

1. Install backend dependencies:

   ```bash
   npm install
   ```

2. Install frontend dependencies:

   ```bash
   npm install --prefix frontend
   ```

3. Copy the example env files and fill in your own values:

   ```bash
   cp .env.example .env
   cp frontend/.env.example frontend/.env
   ```

   - In `.env`: `MONGODB_URI`, `CLERK_SECRET_KEY`, `ADMIN_EMAIL`, and the `CLOUDINARY_*` keys.
   - In `frontend/.env`: `VITE_CLERK_PUBLISHABLE_KEY`.

4. (Optional) seed some demo songs/albums:

   ```bash
   npm run seed:albums
   npm run seed:songs
   ```

## Running in development

Run the backend and frontend in two terminals:

```bash
npm run dev:backend    # http://localhost:5000
npm run dev:frontend   # http://localhost:3000 (proxies /api and /socket.io to the backend)
```

## Production build

```bash
npm run build   # builds frontend/dist
npm start        # serves the API and the built frontend from one Express server
```

Set `NODE_ENV=production` so the backend serves `frontend/dist`.

## Scripts (backend, run from repo root)

| Script             | Description                                      |
| ------------------ | ------------------------------------------------- |
| `npm run dev`       | Start the backend with nodemon                    |
| `npm run dev:backend`| Same as `npm run dev`                             |
| `npm run dev:frontend`| Start the Vite dev server (from repo root)        |
| `npm start`         | Start the backend (production)                    |
| `npm run build`      | Install + build the frontend into `frontend/dist`  |
| `npm run seed:songs` | Insert demo songs into MongoDB                    |
| `npm run seed:albums`| Insert demo albums into MongoDB                   |

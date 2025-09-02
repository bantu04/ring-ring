# Ring-Ring (Single Repo)

This repo includes both the Express + Socket.IO server and the static frontend in `public/`.
Deploy this to Render (or any Node host) and you'll get a single URL for everything.

## Deploy (Render Free)
1. Create a GitHub repo (e.g., `ring-ring`), push these files.
2. On Render → New → Web Service → connect the repo.
3. Start command: `npm start` (Render sets `PORT` automatically).
4. Open the URL Render gives you. The frontend is served from `/` and Socket.IO at the same origin.

No CORS needed since both frontend and server share the same origin.

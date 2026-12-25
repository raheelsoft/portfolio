# Raheel Butt: portfolio

React 18, TypeScript, Vite, Tailwind CSS and framer-motion, with Vercel serverless functions for the contact form and call booking.

## Editing content

All text, projects, experience and skills are in `client/src/data/portfolio.ts`. Edit that file and redeploy.
To show a photo, put it in `client/public/` and set `profile.photo`.

Each entry in `projects` gets its own page at `/work/<slug>`.

## Running it

```bash
npm install
npm run dev     # site on http://localhost:3000, API on :5001
npm run check   # type check
npm run build
```

## Environment variables

Copy `.env.example` to `.env`.

| Variable | Used for |
| --- | --- |
| `EMAIL_USER`, `EMAIL_PASSWORD` | Gmail account and app password that send mail |
| `OWNER_EMAIL` | Where messages and booking notices go |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, `GOOGLE_TOKEN_JSON` | Google Calendar booking (visit `/auth/google` once to create the token) |
| `MEETING_DURATION` | Call length in minutes |

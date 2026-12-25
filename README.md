# Raheel Butt: portfolio

React 18, TypeScript, Vite, Tailwind CSS and framer-motion. A static site.

## Editing content

All text, projects, experience and skills are in `client/src/data/portfolio.ts`. Edit that file and redeploy.
To show a photo, put it in `client/public/` and set `profile.photo`.

Each entry in `projects` gets its own page at `/work/<slug>`.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # type check
npm run build
```

## Contact and booking

There is no server. Both forms open WhatsApp with the message typed, to `profile.whatsapp`.

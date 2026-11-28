# Taseen Portfolio — cosmic glassmorphism personal site

Single-page portfolio for Mubin Ahmed Taseen (Web Developer & Visual Designer).

## Stack
React 18 + TypeScript, Vite, Tailwind CSS, Framer Motion.

## Run locally
```
npm install
npm run dev      # dev server
npm run build    # production build -> dist/
```

## Deploy
`dist/` is a ready static build. Drop it on Netlify, Vercel or any static host
(drag the folder onto app.netlify.com/drop works as-is).

## Where to edit things
- Projects (titles, descriptions, links, videos): `src/data/site.ts` → PROJECTS
- Services / stack pills: `src/data/site.ts` → SERVICES / STACK
- Contact links: `src/data/site.ts` → EMAIL / WHATSAPP. The LinkedIn card in the
  footer is a reserved placeholder; swap the placeholder span for a real link once
  the profile is live.
- Gallery images: `public/gallery/` + CAROUSELS in `src/data/site.ts`.
  The Poster Art tab currently shows a "coming soon" empty state — add poster
  files to `public/gallery/` and a POSTERS array to fill it in.
- Videos: `public/videos/` (mp4 + webm + webp poster per project, all under 2.5 MB).
- Fonts: `public/fonts/` (Winked for display, Plus Jakarta Sans / Inter / JetBrains Mono for body).

## Notes
- All three showcase videos are real screen recordings of the live sites,
  recorded at 1440x900 @ 60fps.
- Background is a generated dark nebula texture layered under a CSS starfield.

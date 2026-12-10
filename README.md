# Subhan Javaid — Portfolio

Personal portfolio built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion** (Framer Motion) and **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

## Edit your content

Everything (bio, links, projects, experience, skills) lives in one file:

```
src/data/profile.ts
```

Before you publish, fill in:

- `profile.linkedin` and `profile.github`: your real URLs
- `featured.results`: your real GeoGuardian numbers (AOI area, converted km², % converted, validation accuracy). They appear as stat cards automatically.
- `featured.links.repo` / `featured.links.demo`: your GeoGuardian repo or dashboard
- `projects[...].links`: e.g. your Render URL for the User Management System

Photos are in `public/images/`. Your CV is `public/Subhan-Javaid-CV.pdf`. Replace it with the same name when you update your résumé.

## Deploy (free)

**Vercel (recommended):** push this folder to GitHub, then import the repo on vercel.com. No config needed.
Set `NEXT_PUBLIC_SITE_URL` to your final URL so link previews (LinkedIn/WhatsApp) use the right image.

**Any static host (Netlify, GitHub Pages, cPanel):**

```bash
npm run build:static   # outputs a fully static site in /out
```

## What's inside

Dark "bento" design: rounded tiles with gradient hairline borders, a soft violet → sky glow, and cursor-following light on every tile.

- **Hero:** a tile grid with your intro, a live "Now @ PITB" tile, an animated mAP@50 counter, a GeoGuardian tile, scrolling stack rows and a live Lahore clock
- **About:** bio, animated stat counters, education
- **Work:** the GeoGuardian feature with an interactive before/after satellite map (True colour / NDVI / Classified / Change), formulas and pipeline, plus animated project tiles
- **Experience:** a timeline that draws itself as you scroll
- **Stack:** skill groups in tiles
- **Contact:** big call to action, copy-email button, links
- Smooth scrolling, scroll-progress bar, active-section nav, fully responsive, reduced-motion support

Code: `src/components/site/`. Colours: top of `src/app/globals.css`.

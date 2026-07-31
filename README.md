# Samir Wankhede — Portfolio

A cinematic, dark, editorial developer portfolio built with Next.js 14 (App
Router), TypeScript, Tailwind CSS, and GSAP. Signature interaction: a
liquid‑glass ripple/displacement effect on the hero portrait that reveals a
holographic "scanned" version of the BEFORE image as the cursor moves over it.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```bash
npm run build
npm start
```

## Deploy to Vercel

Push this folder to a GitHub repo and import it in Vercel, or run:

```bash
npx vercel
```

No environment variables are required to run the site. One optional variable
enables live data (see below).

## Replace the placeholder portrait — do this first

`public/portrait-before.svg` and `public/portrait-after.svg` are geometric
placeholders so the site runs immediately, but they are **not real photos**.
To swap them in:

1. Export two images at the same crop/composition (headshot + shoulders) —
   ideally the same resolution, e.g. `1000×1250`:
   - `portrait-before.jpg` — a normal professional photo.
   - `portrait-after.jpg` — the same shot with a facial-scan / holographic
     wireframe treatment (Photoshop, Figma, or any editor works — cyan/green
     mesh lines, HUD-style overlays, glowing contours).
2. Drop both files in `/public`.
3. Open `components/Hero.tsx` and change the two constants near the top:
   ```ts
   const PORTRAIT_BEFORE = '/portrait-before.jpg';
   const PORTRAIT_AFTER = '/portrait-after.jpg';
   ```
   That's the only edit needed — the liquid-glass canvas reads whatever
   images these point to.

Keeping both images pixel-aligned (same framing, same size) matters more
than resolution, since the effect samples them directly.

## Add real project screenshots

Both `ShoppyGram` and `CareerLink` render a generated placeholder mockup by
default. To show real screenshots instead, no component code needs
touching — just:

1. Create a `public/projects/` folder.
2. Add your screenshots there, e.g.:
   - `public/projects/shoppygram.jpg`
   - `public/projects/careerlink-browser.jpg`
   - `public/projects/careerlink-recruiter.jpg`
   - `public/projects/careerlink-jobseeker.jpg`
3. Open `lib/data.ts` and set the matching `screenshot` fields (currently
   `null`):
   ```ts
   // inside projects.shoppygram
   screenshot: '/projects/shoppygram.jpg',

   // inside projects.careerlink
   screenshot: '/projects/careerlink-browser.jpg',
   dashboardScreenshots: {
     recruiter: '/projects/careerlink-recruiter.jpg',
     jobseeker: '/projects/careerlink-jobseeker.jpg',
   },
   ```

Each field is independent — set only the ones you have. Anything left
`null` keeps the generated placeholder for that spot, so you can add
screenshots incrementally. Images render with `next/image` at a 16:10 crop
(`object-cover`, top-aligned), so a standard browser-window screenshot
(landscape, chrome/toolbar visible or cropped, your choice) drops in
cleanly.

## Live GitHub contribution graph (optional)

The Activity section calls `/api/github`, a server route that queries
GitHub's GraphQL API for real contribution data — current streak, longest
streak, total contributions, active days. It **never fabricates numbers**:
without a token it shows an honest "not connected" note instead of fake
stats.

To enable it:

1. Create a classic or fine-grained GitHub personal access token (no special
   scopes are needed to read your own public contribution data).
2. Copy `.env.example` to `.env.local` and set `GITHUB_TOKEN=...`.
3. Restart the dev server (or set the same variable in your Vercel project
   settings for production).

The token is read server-side only inside `app/api/github/route.ts` and is
never sent to the client.

## Project structure

```
app/
  layout.tsx        — fonts, metadata, structured data, global providers
  page.tsx           — assembles all sections
  globals.css        — design tokens, cursor, grain, focus states
  api/github/route.ts — server-side GitHub GraphQL proxy
components/
  Navbar, MobileMenu, CustomCursor, PageLoader
  Hero, LiquidGlassPortrait   — signature hero + interaction
  Marquee, About, Stats
  Stack, TechNetwork          — interactive tech graph (list on mobile)
  Projects, ShoppyGram, CareerLink, CareerLinkArchitecture
  GithubActivity, ContributionGrid
  ExperienceTimeline, Education, Achievements
  Contact, Footer
lib/data.ts          — all copy and structured content in one place
```

Edit `lib/data.ts` to change any text, stats, project details, or links —
components read from it rather than hard-coding copy.

## Notes on content accuracy

All resume facts (CGPA, streaks, internship dates, certifications) are taken
directly from the brief and kept in `lib/data.ts` as the single source of
truth. If any of these change, update them there rather than in the section
components.

## Performance & accessibility

- Respects `prefers-reduced-motion` (loader, marquee, cursor distortion,
  liquid-glass grid displacement all degrade to static/simple states).
- Custom cursor and hero touch interaction are disabled on touch devices;
  the liquid-glass canvas responds to `pointer` events so it also works on
  touch, just without the desktop cursor overlay.
- Semantic sectioning, visible focus states, skip-to-content link, alt/ARIA
  labels on the interactive SVG diagrams.
- Fonts loaded via `next/font/google` (self-hosted at build time, no
  render-blocking external requests).

## Known follow-ups

- Swap in real portrait photography (see above) — this is the single
  highest-impact change.
- Add a `GITHUB_TOKEN` for live contribution data.
- The contact button is a `mailto:` link by default; wire it to a form
  handler (e.g. Resend, Formspree) if you want in-page submission instead.

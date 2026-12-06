# Berean Kids website

The site for Berean Kids, the children's ministry of Berean Mission Church.
Built with [Astro](https://astro.build) as static pages, ready for Vercel.

## Run it

    npm install
    npm run dev          # local site at http://localhost:4321
    npm run build        # production build in dist/

## Deploy on Vercel

Import the repository in Vercel. It detects Astro on its own
(build `npm run build`, output `dist`). `vercel.json` turns on clean URLs.

## Where things live

- `src/pages/` one file per page: home (`index.astro`), `register`, `registered`,
  `sign-in`, `events`, `events/family-ice-skating`
- `src/data/site.js` times, address, classes and links shown on the site
- `src/data/events.js` sample events (to be replaced by Planning Center)
- `src/styles/site.css` design tokens and styles from the Berean Kids design system
- `public/images/` logos and the photo

## Not connected yet

- Register Your Family: the form is drawn but sends nothing. It will post to
  Planning Center once the team picks the intake (People form or Registrations).
- Parent sign-in: drawn only. Method and what sits behind it are undecided.
- Events: hand-copied sample. Later a server function reads the Planning Center
  API (token kept on the server, never in the browser) and filters a kids category.
  That needs the `@astrojs/vercel` adapter.

Unconfirmed details stay as [BRACKET] placeholders. Do not invent details.

`npm run preview:files` builds a copy with relative links in `preview/`, used
for sharing private previews. It is not part of the Vercel deploy.

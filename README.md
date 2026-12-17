# Aalavriksham Senior Living

Website front end. React, TypeScript and Vite, with no backend.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run lint
```

## Where things are

- `src/content/site.ts`: all copy, phone numbers, address and services. Edit this to change text.
- `src/content/serviceDetails.ts`: the in-depth text in each service's "View details" popup.
- `src/components/`: one file per page section, plus the illustrations (`ServiceArt`, `MealArt`, `HomeFront`).
- `src/components/Choice.tsx`: the dropdowns in the enquiry sentence.
- `src/components/banyan.ts`: drawing and physics for the hero tree, also used in the corner of the service popups.
- `src/components/limbs.ts`: the tree in the services section, drawn around the text with one limb for each service.
- `src/styles/base.css`: colours, type and buttons. `sections.css`: layout per section.

## Pages

`/` is `src/pages/Home.tsx`, `/about` is `src/pages/About.tsx`, `/residents` is `src/pages/Residents.tsx` and each
service has a page at `/services/...` from `src/pages/Service.tsx`.

`npm run build` writes every page as finished HTML (`scripts/prerender.mjs`), along with `404.html`, `robots.txt` and
`sitemap.xml`. Do not add an "SPA fallback" or a catch-all rewrite on the web host: unknown addresses should get
`404.html` with a 404 status. `vercel.json` already sets this up for Vercel.

## Search engines

- The live address comes from the environment variable `VITE_SITE_URL`, for example `https://www.example.com`. On
  Vercel, add it under Settings > Environment Variables and redeploy. Locally, copy `.env.example` to `.env`.
  **Set it before launch.** Without it the site works, but every page asks search engines not to list it, there is no sitemap, and shared links show no picture.
- `src/content/seo.ts`: the title and description of every page, as shown in Google and link previews.
- `src/head.ts`: the remaining tags, and the business details for search engines. Add only facts, and never ratings.
- `public/og.jpg` (1200 x 630) is the picture shown when a link is shared.

## Resident videos

Add Aalavriksham's own videos to `ourVideos` in `src/content/site.ts`. The Residents page, its navbar link and the
home page section appear on the live site once there is at least one. The home page shows the first four.

`sampleVideos` are stand-ins from another home. They are labelled, shown only under `npm run dev`, and removed from
`npm run build`.

## Enquiry form

With no backend, the form opens a pre-filled email in the visitor's mail app. To send enquiries to a server
instead, replace `submit` in `src/components/Contact.tsx`.

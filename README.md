# JYN storefront

Streetwear store built with Next.js, React, TypeScript, Tailwind CSS and GSAP. It runs on sample data with no accounts, and switches to Shopify and Supabase when their keys are set.

## Run it

```
npm install
npm run dev        # http://localhost:3100
```

`npm run build` then `npm start` runs the production version.

## Change things

| What | Where |
| --- | --- |
| Products, prices, sold-out sizes, collections | `src/content/catalog.ts` |
| Social links, support email, shipping rates, menu, demo codes | `src/content/site.ts` |
| Zodiac signs (add `collection` when a sign's drop goes live) | `src/content/zodiac.ts` |
| Lookbook images and hotspots | `src/content/looks.ts`, `public/lookbook/` |
| Size chart | `src/content/sizes.ts` |
| Garments floating in the hero | the `lineup` list in `src/app/page.tsx` |
| Colours, type and motion | `src/app/globals.css` |
| Policies and story | `src/app/*/page.tsx` |

Gold "Before launch" notes on the site mark text that needs the owner's approval. Remove each `<OwnerNote>` when its text is final.

## Images

Untouched originals are in `assets/source`. Everything in `public` is built from them by the scripts in `pipeline`:

- `garments.py` cuts the tees out of the product photos, removes the print to get blanks, and places the original artwork at full resolution.
- `fabric.py` and `lookbook.py` make the close-ups and lookbook frames.
- `layers.py`, `sculpture.py` and `camp.py` make the hero scenery (the last two need Blender's `bpy`).
- `logo.py` traces the logo to SVG.

To use new photography, save it over the matching file in `public/products` or `public/lookbook`.

Photo and model credits (all CC0) are in `assets/licensed/credits.json`. The bust is "Marble Bust 01" and the trees are "Fir Sapling Medium", both from Poly Haven. Fonts are Dela Gothic One, Archivo and Special Elite, under the SIL Open Font License or Apache License.

## What is real and what is demo

| Works now | Demo until connected | Needs |
| --- | --- | --- |
| Browsing, filters, search, bag, wishlist, size guide, lookbook | Checkout and orders (labelled, never charges) | Shopify, see `docs/SHOPIFY.md` |
| Contact and newsletter forms, sent to the email in `site.ts` through FormSubmit | | One-time activation from the first email |
| | Accounts (device-only profile, no password) | Supabase, see `docs/SUPABASE.md` |

## Tests

```
npm run typecheck
npm test                    # unit
npm run test:e2e            # shopping flows, server must be running
node tests/e2e.mjs shop     # one group: shop browse order device wide0 wide1 links
```

## Publish to GitHub Pages

```
npm run deploy
```

This builds a plain-file copy and pushes it to the `gh-pages` branch. The site is at https://123jols.github.io/JYN/. In the repository, Settings > Pages must be set to "Deploy from a branch", `gh-pages`, `/ (root)`.

Pushing to `main` saves the code but does not update the live site. Run `npm run deploy` for that. To preview first, run `npm run build:pages`, then `npm run preview:pages`.

GitHub Pages cannot run server code. Live Shopify checkout needs a host that can, such as Vercel or Netlify, using the normal `npm run build`. Before taking real orders, clear the gold notes and place a test order.

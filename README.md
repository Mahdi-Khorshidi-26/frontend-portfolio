# Mahdi Khorshidi — one-page frontend portfolio

A single-page Next.js 15 portfolio (React 18 + Tailwind v4 + Motion), populated from your résumé.

## Run it

```bash
cd portfolio
npm install        # only needed once
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Where everything lives

| What | File |
| --- | --- |
| Projects, skills, timeline, contact details | `data/portfolio.ts` |
| Page sections | `components/Hero.tsx`, `Projects.tsx`, `Stack.tsx`, `Path.tsx`, `Contact.tsx`, `Nav.tsx` |
| Colours, fonts, grain texture | `app/globals.css` |
| Cover art (SVG wireframes) | `public/projects/` |
| Résumé PDF served at `/resume.pdf` | `public/resume.pdf` |

## Swap the placeholder art for real screenshots

Each project card reads `public/projects/<imageSeed>.svg`. Drop a real screenshot in
`public/projects/` (e.g. `b2b-storefront.png`) and change `imageSeed` in `data/portfolio.ts`
to match. If the screenshot is wider than the card it crops at 190px tall.

## Things worth adding next

- Real screenshots of the Shopify/Magento/Negin Tabiat builds (the strongest proof).
- GitHub links per project — the cards currently link to the live stores only.
- Deploy: `npm run build` then point Vercel/Netlify at the `portfolio` folder.

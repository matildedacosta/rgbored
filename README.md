# rgbored
This is where RGBored's portfolio website project lives.

## Stack

- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — lint with oxlint

## Deployment

Hosted on [Vercel](https://vercel.com). Pushes to `main` deploy to production and every pull request gets a preview deployment.

`vercel.json` rewrites all routes to `index.html` so client-side routes (e.g. `/the-story`) work on refresh.

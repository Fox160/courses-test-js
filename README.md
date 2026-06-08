# Our Online Courses

Pixel-perfect adaptive landing page built from the design mockup.

## Stack

- HTML + vanilla JavaScript (ES modules)
- SCSS with BEM methodology
- Fluid layout from 320px to 1920px without hard breakpoints

## Features

- Live search by course title
- Category filtering with grouped sections on the "All" tab
- Load more button for additional courses

## Development

```bash
npm install
npm run dev
```

Open `index.html` in the browser (use a local server for ES modules).

## Build

```bash
npm run build
```

Compiles SCSS to `public/css/main.css`.

## Deploy on Vercel

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will use `npm run build` from `vercel.json`
4. Deploy

The site is a static project — no server runtime required.

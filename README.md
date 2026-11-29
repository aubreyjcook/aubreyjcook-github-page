# aubreyjcook-github-page

Personal website for [www.aubreyjcook.com](https://www.aubreyjcook.com), built with Next.js and deployed as a static export to GitHub Pages.

## Stack

- Next.js App Router with `output: 'export'`
- Tailwind CSS + shared terminal chrome (`styles/site.css`)
- Static demos and the JS sandbox terminal under `public/`

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Static files land in `out/` (including `CNAME` and `.nojekyll`). Preview locally with:

```bash
npm start
```

## Deploy

Pushes to `main` run [`.github/workflows/nextjs.yml`](.github/workflows/nextjs.yml), which builds the export and deploys `./out` to GitHub Pages. Custom domain: `www.aubreyjcook.com` (`public/CNAME`).

## Routes

Clean App Router paths (`/`, `/portfolio/`, `/experience/`, …). School demos and the sandbox terminal stay as static HTML under `/portfolio/personal/school/` and `/js-terminal/`. Old `/pages/*.html` bookmarks redirect via files in `public/pages/`.

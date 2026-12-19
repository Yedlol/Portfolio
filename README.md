# Syed Iqmal Portfolio

React + Vite + TypeScript + Tailwind CSS. Live at https://yedlol.github.io/Portfolio/

## Run locally

```
npm install
npm run dev        # http://localhost:5173/Portfolio/
npm run build      # production build into dist/
npm run preview    # serve dist/ at http://localhost:4173/Portfolio/
```

## Edit content

All text (projects, experience, skills, contact) is in `src/data/content.ts`.
Images go in `public/images/`. To add a profile photo, put it at `public/images/profile.jpg`
and set `photo: 'images/profile.jpg'` in `profile`.

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.
One-time setup: repo Settings → Pages → Source → **GitHub Actions**.

The previous static site is tagged `v1-static`.

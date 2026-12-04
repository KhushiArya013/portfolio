# Khushi Arya, Portfolio

React + Vite + Tailwind CSS v4 + lucide-react.

## Run locally
    npm install        # first time only
    npm run dev        # http://localhost:5173  (Ctrl+C to stop)

## Build
    npm run build      # outputs to dist/
    npm run preview    # test the production build

## Edit content
- All text, links and projects: `src/data/content.js`
- Project links: set `github` / `live` on a project. Empty string hides the button.
- Resume: replace `public/Khushi_Arya_Resume.pdf` (keep the same file name).

## Deploy (Vercel)
Framework: Vite · Build command: `npm run build` · Output directory: `dist`
Every `git push` to `main` redeploys automatically once the repo is imported in Vercel.

# Abish Nuralim — personal portfolio
React + TypeScript portfolio in English, Russian and Kazakh. Pinterest-inspired visual reference exclusively from VoltAgent awesome-design-md; see DESIGN.md.

## Local development
```sh
npm ci
npm run dev
```
Open the local URL printed by Vite. `npm run build` type-checks and creates `dist/`; `npm run preview` previews that build. `npm test` runs browser checks (install browser once with `npx playwright install chromium`).

## Architecture
- `src/data/content.ts`: typed translations and project descriptions.
- `src/hooks/`: language persistence and repeatable scroll reveals.
- `src/components/`: cards, native project dialog and inversion cursor.
- `src/App.tsx`: section composition and filter/dialog state.
- `src/styles.css`: all layout, color and motion rules.
- `public/images/`: user-supplied photos; originals remain in repository root.
- `docs/`: requirements, architecture, content provenance and submission checklist.

## GitHub Pages
Push this project to your repository, then select GitHub Actions as the Pages source in repository Settings → Pages. Included `.github/workflows/deploy.yml` builds and uploads `dist`. Relative asset paths support both project subpaths and custom domains. No backend or environment secrets are needed. Use the resulting URL for hosted checks; no deployment has been performed in this session.

## InfinityFree
The coursework explicitly requires InfinityFree, even if GitHub Pages is used for preview. Upload the contents of `dist/` to the hosting document root and enable HTTPS. No Node server is required. Confirm the hosting requirement with your teacher before substituting GitHub Pages.

## Remaining owner input
Previous school, future plans, optional completed subjects (selected project portfolio is already present), photo ownership/permission confirmation, Kazakh translation review and another person's user test. Do not mark these complete without actual evidence. No private phone/email or downloadable CV is published.

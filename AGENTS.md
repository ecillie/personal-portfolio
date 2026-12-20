# Repository instructions

React 19, TypeScript, Vite, React Router, Tailwind CSS 4. Node 22.13 or newer.
Content lives in `data/`, layout in `src/`.

## Commands

Run from the repository root.

```bash
npm ci               # setup
npm run dev          # dev server at http://localhost:5173
npm run lint         # TypeScript check (tsc --noEmit)
npm test             # node:test with TypeScript stripping
npm run build        # type check, then build to dist/
```

CI runs lint, test, and build in that order.

## Content changes

- Edit the files in `data/` and `public/` described in
  [docs/content.md](docs/content.md). Keep their TypeScript shape and leave
  layout code in `src/` alone.
- Add a `github` or `demo` URL to a project only after checking it works.
- Keep skills limited to technologies on the resumes, in the project records,
  or in the source repositories.
- State only facts that appear in the resumes, papers, or project repositories.
  The two resumes in `public/resumes/` are the source of truth for experience.
- Do not publish the phone number from the resumes.

## Code

- The site is one single-page app. Pages and routes are in `src/App.tsx`;
  styles are in `src/index.css`.
- Imports use the `@/` alias for the repository root, for example `@/data/site`.
- Blog PDFs are served from `/papers/`, not `/blog/`, so `/blog` is a route and
  not a directory.
- Clicks are logged automatically. Use `data-log-label`, `data-log-section`, and
  `data-log-action` to name controls; see [docs/logging.md](docs/logging.md).

## Branches

Feature branches start from current `origin/Prod` and every PR targets `Prod`.
A green PR merges and deploys by itself, so open drafts for unfinished work. See
[docs/ci-cd.md](docs/ci-cd.md).

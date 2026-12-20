# Portfolio Website

Evan Cillie's personal portfolio: projects with write-ups, experience, papers and
reports, and downloadable resumes. It is a static single-page app, so there is
no server code or database.

The stack is React 19, TypeScript, Vite, React Router, and Tailwind CSS 4.
Use Node.js 22.13 or newer.

## Quick start

```bash
npm ci
npm run dev
```

Open the URL Vite prints, normally `http://localhost:5173`.

Before opening a PR, run the same checks CI does:

```bash
npm run lint
npm test
npm run build
```

## Where to look

| Topic | Read |
| --- | --- |
| Lint, test, and content rules for agents | [AGENTS.md](AGENTS.md) |
| Editing projects, experience, resumes, and blog posts | [docs/content.md](docs/content.md) |
| Branch flow, CI, and what a merge deploys | [docs/ci-cd.md](docs/ci-cd.md) |
| Server setup, runtime config, and manual deploys | [docs/deployment.md](docs/deployment.md) |
| Browser logging and log levels | [docs/logging.md](docs/logging.md) |

Feature branches start from current `origin/Prod` and every PR targets `Prod`.
A green PR merges and deploys itself; open a draft to hold one back.

## Repository map

| Location | Purpose |
| --- | --- |
| `src/` | App, pages and routes (`App.tsx`), styles (`index.css`), PDF viewer, browser logging |
| `data/` | Editable content: site copy, projects, experience, resumes, blog posts |
| `public/resumes/`, `public/papers/` | Resume PDFs and blog PDFs, served at `/resumes/` and `/papers/` |
| `public/logging-config.json` | Runtime logging level and endpoint |
| `tests/` | Node test runner suites for the blog data and logging |
| `dev/` | Local development helpers, such as the localhost file log |
| `docs/` | Project documentation |
| `.github/workflows/` | Test, merge, and deploy automation |

# Deployment

The site is a static build. `npm run build` type checks and writes the site to
`dist/`. A merge into `Prod` deploys it to the Oracle server through
[the CI workflow](ci-cd.md). This page covers how the server is set up and what
to do by hand.

## Oracle server

nginx serves the built files. It must:

- serve existing files directly and fall back to `index.html` for application
  routes, so `/blog` and `/projects/<slug>` load on a direct visit;
- serve `/logging-config.json` with `Cache-Control: no-store` so edits take
  effect on the next page load.

The deploy builds in a git clone on the server, then copies `dist/` into the
directory nginx serves. It never overwrites the server's copy of
`logging-config.json`.

## Runtime logging config

`logging-config.json` can be edited in the web root without a rebuild:

```json
{
  "level": "info",
  "endpoint": "/api/logs"
}
```

The endpoint is optional. To collect production logs, route that path to a
service that accepts JSON `POST` requests and stores or forwards each entry.
Keep that route outside the SPA fallback. The site itself is static and does not
provide a log receiver. Do not put tokens or credentials in this public file.
The endpoint must be a same-origin path. See [logging.md](logging.md) for the
levels and what is recorded.

## Deploying by hand

Normally you do not need to. If the workflow is unavailable, on the server:

```bash
cd <DEPLOY_PATH>
git fetch --prune origin && git checkout Prod && git pull
npm ci
npm run build
```

Then copy `dist/` into the nginx root, leaving `logging-config.json` alone.

## Vercel

`vercel.json` rewrites every path to `index.html`, so the site also runs on
Vercel with the Vite preset, `npm run build`, and the `dist` output directory.
Vercel is used for previews; production is the Oracle server.

# CI and releases

Code moves `feature -> Prod`. Every pull request into `Prod` runs
`test -> automerge -> deploy` in one workflow. Each job runs only if the one
before it passed, so nothing deploys unless its tests passed and it merged.

| Job | Does |
| --- | --- |
| `test` | On every PR into `Prod`: `npm ci`, `npm run lint`, `npm test`, `npm run build` (Node 22). |
| `automerge` | Merges the PR with a merge commit, pinned to the commit that was tested. Skips drafts and PRs from forks. |
| `deploy` | Builds the merged commit on the server, publishes `dist/` to the nginx root, then checks the live site serves the new build. |

The workflow is `.github/workflows/deploy.yml`. `npm run lint` runs the
TypeScript check only (`tsc --noEmit`).

## Branch rules

- Feature branches start from current `origin/Prod` and open their PR into `Prod`.
- Do not merge by hand. A green PR merges and deploys itself; mark a PR as a
  draft to hold it.
- Runs for the same branch queue instead of cancelling, and only one deploy
  runs at a time.

## What deploy does

1. Connects over SSH, checks out the merged commit in the server's clone, and
   runs `npm ci` and `npm run build`. It fails instead of discarding uncommitted
   changes on the server.
2. Copies `dist/` into the directory nginx serves with `rsync --delete`. It
   refuses to run if that directory has no `index.html`, and it keeps the
   server's `logging-config.json`.
3. Downloads the live `index.html` and compares it with the built one. A
   mismatch fails the run.

See [deployment.md](deployment.md) for the server setup.

## Repository settings

| Name | Kind | Purpose |
| --- | --- | --- |
| `SSH_KEY` | secret | Private key for the deploy user. |
| `IP_ADDRESS` | secret | Server address. |
| `SSH_USER` | variable | Deploy user. Defaults to `ubuntu`. |
| `DEPLOY_PATH` | variable | Git clone the site is built in. Defaults to `/home/ubuntu/personal-portfolio`. |
| `WEB_ROOT` | variable | Directory nginx serves. When unset, it is read from the nginx config, and the deploy fails if there is not exactly one `root`. |
| `SITE_URL` | variable | Live URL for the check step and the Deployments page. Defaults to `http://<IP_ADDRESS>/`. |

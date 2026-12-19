# Security status - developer-portfolio-2

`pnpm audit` reports **no known vulnerabilities** for this app (December 2026).

## History

This template used to be built with Create React App (`react-scripts`). CRA is deprecated
and pins old build-time packages (`nth-check`, `svgo`, `webpack-dev-server`,
`serialize-javascript`, ...), which caused a steady stream of security alerts that could not be fixed
by updating dependencies.

It now builds with [Vite](https://vite.dev/):

- `pnpm dev:portfolio-2` starts the dev server on port 3002
- `pnpm build:portfolio-2` writes the production site to `build/`
- `index.html` lives in the app root (Vite convention), not in `public/`
- Files containing JSX use the `.jsx` extension

## Keeping it secure

- Dependabot opens grouped, monthly update PRs for the whole workspace
- CI (`.github/workflows/ci.yml`) lints and builds every app on each pull request
- Run `pnpm audit` from the repository root to check for known vulnerabilities

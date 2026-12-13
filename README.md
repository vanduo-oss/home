> ⚠️ **Maintenance ending 2027-01-31.** vanduo-oss cannot continue maintaining this project due to lack of time resources. Critical/security fixes only until the final release (2027-01-15 freeze); the repository will be archived on **2027-01-31**. There is no replacement or migration path. See the [pinned announcement issue](https://github.com/vanduo-oss/vd3/issues/44) for details and takeover options.

# home

Landing page for [vanduo.dev](https://vanduo.dev/) — a Vue 3 + vite-ssg site that dogfoods [`@vanduo-oss/vd3`](https://www.npmjs.com/package/@vanduo-oss/vd3).

## Stack

- Vue 3 + Vite 8 + vite-ssg (prerendered `/`)
- `@vanduo-oss/vd3` — plugin, core CSS, design tokens, `useThemePreference()`
- GitHub Pages at apex `vanduo.dev` (base `/`)

## Commands

```sh
pnpm install
pnpm dev          # local dev server
pnpm build        # prerender to dist/
pnpm preview      # serve dist/ on :8787
pnpm run typecheck
pnpm lint && pnpm run stylelint && pnpm run format:check
pnpm run test:e2e # visual parity vs live-site baselines
```

Requires Node ≥ 26 and pnpm 10.28.2 (`corepack enable`). `.nvmrc` is `26`.

## Deploy

Push to `main` runs `.github/workflows/deploy.yml` (GitHub Actions → Pages). The repo must use **GitHub Actions** as the Pages source (`build_type=workflow`), not branch deploy.

## OpenSpec

Site changes are governed under `openspec/`. Active change: `vd3-16-storage-badges`.

# Contributing

## Setup

```sh
npm install
npm run check   # lint, typecheck, tests, build
```

- Cards build on `bober-core`, pinned to an exact tag (`#vX.Y.Z`, never `v1.0.0`). If a card needs
  logic the core lacks, it is added to the core, never to this set.
- `npm run check` must be green before every commit. Never use `--no-verify`.
- Releases are git tags; nothing is published to HACS while the repo is private.

## Trying it on a real Home Assistant

Copy `.env.example` to `.env`, fill it in and export it (`set -a; . ./.env; set +a`).

- `npm run deploy:dev` builds, copies the bundle to `BOBEROPIA_DEV_TARGET` (an absolute folder
  named `boberopia`, never inside a `bober-terminal` folder; only that folder is created, so
  its parent must already exist) and registers the
  `/local/boberopia/` Lovelace resource. No other resource is touched.
- `npm run preview` saves `preview.local.yaml` to the admin-only "Boberopia" dashboard at
  `/boberopia-preview`, creating it if missing. Start from `preview.example.yaml`; the local
  file is git-ignored, so real entity ids never enter the repo. Views may use `cards` or
  `sections`; any card type is accepted except a leftover `custom:bober-terminal-*`. No other
  dashboard is touched.

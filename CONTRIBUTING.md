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

# Contributing

## Setup

```sh
npm install
npm run check   # lint, typecheck, tests, build
```

- Cards build on `bober-core`, pinned to an exact tag (`#vX.Y.Z`, never a branch); today `#v1.3.0`. If a card needs
  logic the core lacks, it is added to the core, never to this set. The core documents the options,
  model and methods of every logic class in its [card pages](https://github.com/giampierobono/bober-core#card-catalogue), and the rest in
  [shared modules](https://github.com/giampierobono/bober-core/blob/main/docs/modules.md) and [dashboard strategy](https://github.com/giampierobono/bober-core/blob/main/docs/strategy.md).
- `npm run check` must be green before every commit. Never use `--no-verify`.
- `dist/boberopia-cards.js` is committed. HACS installs the release asset, which the release workflow
  builds from the same source; `npm run check` rebuilds the bundle, so commit the rebuilt file with your
  change. CI fails if the committed bundle is stale.
- Releases are git tags with `boberopia-cards.js` attached as a release asset; HACS installs that asset.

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
- `npm run preview:from -- [--keep-first] [--from-path /my-dashboard/] <viewsDir> <view.yaml>...`
  builds `preview.local.yaml` from Home Assistant dashboard view files (file names are relative
  to `<viewsDir>`), then runs the preview. It resolves `!include` (never outside the parent of
  `<viewsDir>`), rewrites `custom:bober-terminal-` to `custom:boberopia-` and, with
  `--from-path`, the source dashboard's path (here `/my-dashboard/`) to `/boberopia-preview/`,
  so navigation stays inside the preview. There is no default path. It changes nothing else.
  Any other custom YAML tag fails with an error. It overwrites `preview.local.yaml`; `--keep-first` keeps the existing file's first view
  in front of the generated ones.
- `npm run census -- <viewsDir> <states.json> [--skip sandbox.yaml]` mounts every
  `custom:boberopia-*` card of the view YAML files in `<viewsDir>` in happy-dom (`!include` is
  resolved) and prints, per view, which creatures render whole (`WHOLE:`) and which only as
  heads (`heads:`), then `whole: k/n` and the creatures that are never whole. Each card that
  fails to mount (an unknown `custom:boberopia-*` tag included) prints `! mount failed: <file>
<type>: <message>`. Exit codes: 0 when every creature is whole and every card mounted; 1 when
  some creature is never whole, a card failed to mount or the folder has no views; 2 on a usage
  or run error. It never calls Home Assistant; `<states.json>` is the `/api/states` shape.
  Make a snapshot as your own step: in Home Assistant create a long-lived access token (profile
  page), then `curl -s -H "Authorization: Bearer $HA_TOKEN" "$HA_URL/api/states" > my.states.local.json`
  with `HA_TOKEN` and `HA_URL` set in your shell. Name it `*.states.local.json` so Git ignores it.

## Throwaway demo

`npm run demo:up` starts only `boberopia-demo` on `127.0.0.1:8125`. It creates a
temporary Home Assistant config in the system temp directory, gives its demo user
the Boberopia theme and exposes a `custom:boberopia` dashboard. It refuses a taken
port and never changes another container. `DEMO_EMPTY=1 npm run demo:up` starts an
empty instance. Run `npm run demo:down` to remove only the demo container and its
temporary files.

## Regenerating screenshots

Every image in `docs/images/` (and the theme shots in `../boberopia-theme/docs/images/`) comes
from the throwaway demo instance or from a local fixture page, never from a real Home Assistant.
Run `npm run demo:up` first (it builds the bundle and starts `boberopia-demo`), then
`npm run screenshots`, then `npm run demo:down`. `npm run screenshots -- --only <part>` takes one
part only: `cards` (one PNG per card type), `strategy` (the generated views, desktop and phone),
`roster` (`creatures.png` and `creatures.gif`), `creatures` (one GIF per creature in
`docs/images/creatures/`), `tour` (`cards-tour.gif`), `header` (`header-anim.gif`) or `theme`
(the theme's dashboard, settings and phone shots). `roster` and `creatures` mount the real
creature renderer on a fixture page and need no demo. Each creature plays the story of its home
card: the ones whose card walks them (`WALKERS` in `tools/screenshots.mjs`) idle, walk while
busy and idle again; every other one dozes, wakes up and dozes off again without moving. Keep
`WALKERS` in step with the cards that pass `walk` to their resident. The script reads the demo's token from its
temp folder and never prints it, and it never taps a card.

It needs Docker (for the demo), Chromium at `CHROMIUM_PATH` (default `/usr/bin/chromium`;
`playwright-core` downloads no browser), `ffmpeg` for the GIFs, `python3` with Pillow for the
lossless PNG recompression (skipped with a warning without it), and a `boberopia-theme` checkout
next to this repo (`../boberopia-theme`): the demo loads the theme from it and the theme shots are
written into it. Look at every new image before committing it: no error card, no clipped
creature, no creature caught mid-step.

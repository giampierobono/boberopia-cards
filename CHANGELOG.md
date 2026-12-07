# Changelog

## 1.0.0 - 2026-12-07

First release.

- 25 cards for tiles, buttons, gauges, tables, logs, cameras, climate, covers and network, each with a visual editor.
- 17 original creatures, from Blockle to Treekachu. Each device gets the one that fits it, and shows its mood.
- A **Boberopia** dashboard strategy that builds a home view, one view per area and an Other view.
- Colours come from the `--boberopia-*` palette of the Boberopia theme, with built-in fallbacks.
- The Fredoka font is bundled, so no request leaves your instance.
- Creatures move by transform and opacity only, and stop with `prefers-reduced-motion`.

What changed just before the release:

- The panel shows an animated icon (`icon`, `icon_color`, `icon_anim`) and a weather panel's creature stays awake.
- Creatures react to their device and move while idle.
- New Christmas-tree creature for festive plugs.
- The switchboard shows the creature its devices share.
- `npm run census` reports which creatures render whole in your dashboard views.

# Changelog

## 1.1.1 - 2026-12-18

- The README explains how to install from the HACS default store, without adding a custom repository.
- Documentation only: the cards work exactly as before.

## 1.1.0 - 2026-12-14

- New card `boberopia-lan-devices`: the devices on the network with address, name, kind, maker, state and last answer, from a sensor with a `devices` attribute.
- Built on bober-core 1.3.0.

## 1.0.0 - 2026-12-07

First release.

- 25 cards for tiles, buttons, gauges, tables, logs, cameras, climate, covers and network, each with a visual editor.
- 17 original creatures, from Blockle to Treekachu. Each device gets the one that fits it, and shows its mood.
- A **Boberopia** dashboard strategy that builds a home view, one view per area and an Other view.
- Colours come from the `--boberopia-*` palette of the Boberopia theme, with built-in fallbacks.
- The Fredoka font is bundled, so no request leaves your instance.
- Creatures move by transform and opacity only, and stop with `prefers-reduced-motion`.
- The panel can show an animated icon (`icon`, `icon_color`, `icon_anim`); on a weather panel the creature stays awake.
- A switchboard whose devices share one creature shows that creature.

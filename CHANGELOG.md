# Changelog

## Unreleased

**Deploy note:** this build drops the panel `cards` and the switchboard `show_activity` options. Deploy it only after the dashboards that use them are regenerated. The last build that accepts them is `ed2025c`.

- The panel shows an animated icon (`icon`, `icon_color`, `icon_anim`) and a weather panel's creature stays awake.
- Creatures react to their device and move while idle.
- New Christmas-tree creature for festive plugs.
- The switchboard shows the creature its devices share.
- `npm run census` reports which creatures render whole in your dashboard views.

# boberopia-fan

Fan panel: a turning pastel pinwheel, status, mode, a power brick, speed bricks and preset bricks.

![A boberopia-fan: Breezle on top, a pastel pinwheel, the status On at 66%, an on/off pill, speed steps and preset buttons](../images/fan.png)

The pinwheel turns while the fan runs, faster at higher speeds, next to the status (`On`, `Off`
or `Offline`) and the mode (a preset, `Manual 66%` or `On`). Speed bricks are filled butter up to
the current speed. It suits air purifiers as well as fans.

## Options

| Option     | Type            | Default                  | Description                                                                           |
| ---------- | --------------- | ------------------------ | ------------------------------------------------------------------------------------- |
| `entity`   | entity          | —                        | The `fan` entity.                                                                     |
| `title`    | string          | `Fan`                    | Title line.                                                                           |
| `source`   | string          | the entity id            | Text of the link at the right of the title; it opens the more-info dialog.            |
| `presets`  | list of strings | the fan's `preset_modes` | Preset bricks to show. Must be a list; `[]` shows none.                               |
| `speeds`   | boolean         | `true`                   | `false` hides the speed bricks; a small speed meter shows the speed instead.          |
| `creature` | string          | —                        | Optional. A creature id (such as `dampling`) to live on the card in place of Breezle. |

The speed bricks need a fan with a `percentage_step` below 100. The pinwheel speed follows the fan's `percentage`. Speed bricks set the percentage to a multiple of `percentage_step`; preset bricks call `fan.set_preset_mode`; the power brick calls `fan.turn_on` or `fan.turn_off`. Bricks are disabled while the fan is unavailable or unknown. Numbers follow the number format of your Home Assistant profile.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-fan
entity: fan.example_fan
```

```yaml
type: custom:boberopia-fan
entity: fan.example_air_purifier
title: Air purifier
source: living room
presets:
  - auto
  - sleep
```

```yaml
type: custom:boberopia-fan
entity: fan.example_extractor
title: Extractor
speeds: false
presets: []
```

## Tap and hold

The card has no `tap_action` or `hold_action`. The link in the title opens the more-info dialog.

## Editor fields

`entity`, `title`, `source`, `speeds`. `presets` and `creature` are edited in YAML.

## Creature

**Breezle, #003**, lives on the card.

- **Works while the fan runs.** With the fan on, Breezle is busy and walks along the card's
  top edge, with soft breeze lines swirling past.
- **Sleeps when off.** With the fan off it sleeps, parked.
- **Asks for a new filter.** When the fan's `filter_life` attribute drops under 10%, or its
  state mentions a filter, Breezle is worried and says `<name>: time for a new filter`.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the pinwheel stands still and the creature stays
parked.

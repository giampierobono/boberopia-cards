# Boberopia Fan

`custom:boberopia-fan`

A fan or an air purifier. A pastel pinwheel turns while the fan runs, faster at higher speeds,
next to the status (`On`, `Off` or `Offline`) and the mode (a preset, `Manual 66%` or `On`).
Below it are the brick controls: the power brick, one brick per speed step (filled butter up to
the current speed) and one brick per preset. Breezle lives on the card.

## Options

| Option     | Type    | Default | Description                                                                                 |
| ---------- | ------- | ------- | ------------------------------------------------------------------------------------------- |
| `entity`   | string  |         | The fan entity.                                                                             |
| `title`    | string  | `Fan`   | The title.                                                                                  |
| `source`   | string  |         | The text on the right of the title (the entity id without it). A tap on it opens more-info. |
| `presets`  | list    |         | The presets to offer. Without it, the entity's `preset_modes`. `[]` shows none.             |
| `speeds`   | boolean | `true`  | `false` hides the speed bricks; a small speed meter shows the speed instead.                |
| `creature` | string  |         | Optional. A creature id (such as `dampling`) to live on the card in place of Breezle.       |

The speed bricks appear only when the fan has a `percentage_step` below 100. Each brick sets
the percentage of its step. While the fan is unavailable every brick is disabled. Numbers
follow the number format of your Home Assistant profile.

## Example

```yaml
type: custom:boberopia-fan
entity: fan.example_air_purifier
title: Air purifier
source: living room
presets:
  - auto
  - sleep
```

## What the creature does

- **Works while the fan runs.** With the fan on, Breezle is busy and walks along the card's
  top edge.
- **Sleeps when off.** With the fan off it sleeps, parked.
- **Asks for a new filter.** When the fan's `filter_life` attribute drops under 10%, or its
  state mentions a filter, Breezle is worried and says `<name>: time for a new filter`.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the pinwheel stands still and the creature stays
parked.

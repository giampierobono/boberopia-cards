# Boberopia Tile

`custom:boberopia-tile`

A compact status tile. The head of the creature that fits the entity sits next to the label,
with the value under it in big type and a muted sub line below. A bar on the left edge shows
the level: butter when fine, yellow to keep an eye, coral when it needs you and beige when off.
The head is happy when fine, worried at `warn` or `bad`, and grey when the entity is missing or
unavailable (the value is then `--`). A tap opens more-info.

## Options

| Option        | Type                                 | Default         | Description                                                                                  |
| ------------- | ------------------------------------ | --------------- | -------------------------------------------------------------------------------------------- |
| `entity`      | entity                               |                 | Optional. Gives the value, the level and the head.                                           |
| `label`       | string, template                     | friendly name   | The label next to the head.                                                                  |
| `value`       | string, template                     | entity state    | Replaces the value text.                                                                     |
| `sub`         | string, template                     |                 | The muted line under the value.                                                              |
| `unit`        | string                               | entity unit     | Text after the value.                                                                        |
| `decimals`    | number                               | locale default  | Decimals of a numeric state, in the profile's number format.                                 |
| `level`       | `ok`, `warn`, `bad`, `off`, template | from the entity | Forces the level. Without it the level comes from the options below.                         |
| `warn`        | number                               |                 | The numeric state at which the level becomes "keep an eye".                                  |
| `bad`         | number                               |                 | The numeric state at which the level becomes "needs you".                                    |
| `invert`      | boolean                              | `false`         | `true` makes `warn` and `bad` lower bounds.                                                  |
| `good_states` | list of strings                      |                 | States that are fine.                                                                        |
| `bad_states`  | list of strings                      |                 | States that need you.                                                                        |
| `icon`        | string, template                     |                 | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge.   |
| `icon_color`  | string, template                     | ink             | Tints the label and the badge ring, never the creature. Terminal colours are mapped.         |
| `icon_anim`   | `spin`, `float`, `pulse`, template   |                 | Accepted for terminal configs. A small card's head never moves on its own, so it is ignored. |
| `tap_action`  | action                               | more-info       | The action on a tap.                                                                         |
| `hold_action` | action                               |                 | The action on a press held for 500 ms.                                                       |
| `creature`    | string                               |                 | Optional. A creature id whose head the tile shows.                                           |

Without `level`, a tile with no `entity` is fine, and an unavailable or missing entity is off.
Otherwise `bad_states`, then `good_states`, then the numeric thresholds decide. The templated
options are rendered live.

## Example

```yaml
type: custom:boberopia-tile
entity: sensor.example_temperature
label: CPU
unit: °C
decimals: 0
warn: 65
bad: 75
sub: raspberry pi
```

## What the head does

- **Happy when fine, worried at `warn` or `bad`.**
- **Goes grey when offline.** A missing or unavailable entity greys the head.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

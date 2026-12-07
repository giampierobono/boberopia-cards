# boberopia-tile

Status tile with a creature head, a level bar on the edge and a value.

![A boberopia-tile: Thermole's head, the label OUTSIDE, the value 15.6 °C and a secondary line, with a butter-yellow accent bar](../images/tile.png)

The head sits next to the label, with the value under it in big type and a muted sub line below.
The bar on the left edge shows the level: butter when fine, yellow to keep an eye, coral when it
needs you and beige when off. The strategy uses it for sensors with a unit and for binary
sensors.

## Options

| Option        | Type                                 | Default         | Description                                                                                  |
| ------------- | ------------------------------------ | --------------- | -------------------------------------------------------------------------------------------- |
| `entity`      | entity                               | —               | Optional. Gives the value, the level and the head.                                           |
| `label`       | string, template                     | friendly name   | Heading, next to the head.                                                                   |
| `value`       | string, template                     | entity state    | Replaces the value text.                                                                     |
| `sub`         | string, template                     | none            | Muted line under the value.                                                                  |
| `unit`        | string                               | entity unit     | Text after the value.                                                                        |
| `decimals`    | number                               | locale default  | Decimals of a numeric state, written in the profile's number format.                         |
| `level`       | `ok`, `warn`, `bad`, `off`, template | from the entity | Forces the level. Without it the level comes from the options below.                         |
| `warn`        | number                               | none            | Numeric state at which the level becomes "keep an eye" (yellow).                             |
| `bad`         | number                               | none            | Numeric state at which the level becomes "needs you" (coral).                                |
| `invert`      | boolean                              | `false`         | `true` makes `warn` and `bad` lower bounds: the level applies at or below them.              |
| `good_states` | list of strings                      | none            | States that are fine.                                                                        |
| `bad_states`  | list of strings                      | none            | States that need you.                                                                        |
| `icon`        | string, template                     | none            | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge.   |
| `icon_color`  | string, template                     | ink             | Tints the label and the badge ring, never the creature. Terminal colours are mapped.         |
| `icon_anim`   | `spin`, `float`, `pulse`, template   | none            | Accepted for terminal configs. A small card's head never moves on its own, so it is ignored. |
| `tap_action`  | action                               | more-info       | Action on a tap.                                                                             |
| `hold_action` | action                               | none            | Optional action on a press held for 500 ms.                                                  |
| `creature`    | string                               | —               | Optional. A creature id whose head the tile shows.                                           |

Without `level`, a tile with no `entity` is fine, and an unavailable or missing entity is off (the value is then `--`). Otherwise `bad_states`, then `good_states`, then the numeric thresholds decide; anything else is fine. The templated options are rendered live.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-tile
entity: sensor.example_cpu_temperature
label: CPU
unit: °C
warn: 65
bad: 80
sub: processor
```

```yaml
type: custom:boberopia-tile
entity: binary_sensor.example_door
label: Door
good_states: ['off']
bad_states: ['on']
sub: '{{ relative_time(states.binary_sensor.example_door.last_changed) }}'
icon: mdi:door
icon_color: '#ffb000'
```

## Tap and hold

With no `tap_action`, a tap opens the more-info dialog of the entity. `hold_action` is optional; with none, every press is a tap. A hold is a press of 500 ms or more.

## Editor fields

`entity`, `label`, `sub`, `unit`, `decimals`, `warn`, `bad`, `invert`, `icon`, `icon_color`, `icon_anim`, `tap_action`. `value`, `level`, `good_states`, `bad_states`, `hold_action` and `creature` are edited in YAML.

## Creature

A head next to the label: Thermole on a temperature, Dampling on humidity, Peeplet on most other
sensors.

- **Picks itself.** An explicit `creature` wins. With an `icon`, the creature that fits it, or
  the icon in a round badge when none does (`mdi:door` above gets the badge). Without an `icon`,
  the creature that fits the entity (Blockle when nothing fits).
- **Happy when fine, worried at `warn` or `bad`.**
- **Goes grey when offline.** A missing or unavailable entity greys the head.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

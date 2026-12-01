# Boberopia Setpoint

`custom:boberopia-setpoint`

A value against its target: the current value big on the left, the target on the right, and a
scale with the tolerance band in mint, the value's fill and a flag on the target. The verdict
below says whether the value is on target, above it or below it. The fill is green on target,
yellow when a little off and coral when far off. Thermole lives on the card. The card is
read-only, like its terminal twin: it has no buttons, and a tap does nothing unless you set
`tap_action`.

## Options

| Option             | Type   | Default    | Description                                                                                        |
| ------------------ | ------ | ---------- | -------------------------------------------------------------------------------------------------- |
| `entity`           | string |            | The entity with the current value.                                                                 |
| `target_entity`    | string |            | The entity with the target (a number, a select or a thermostat).                                   |
| `title`            | string | `Setpoint` | The title.                                                                                         |
| `source`           | string |            | A short muted line on the right of the title.                                                      |
| `attribute`        | string |            | Read the value from this attribute of `entity` instead of its state.                               |
| `target_attribute` | string |            | Read the target from this attribute of `target_entity`. `temperature` also reads a low–high range. |
| `target`           | number |            | A fixed target. It wins over `target_entity`.                                                      |
| `min`              | number | `0`        | The left end of the scale.                                                                         |
| `max`              | number | `100`      | The right end of the scale.                                                                        |
| `unit`             | string |            | The unit. Without it, the entity's unit.                                                           |
| `tolerance`        | number | `5`        | How far from the target still counts as on target. Twice as far is yellow, beyond that coral.      |
| `decimals`         | number | `0`        | The number of decimals of the value and the target.                                                |
| `direction`        | string | `both`     | `below`: only above the target is off. `above`: only below the target is off. `both`: either side. |
| `creature`         | string |            | Optional. A creature id (such as `dampling`) to live on the card in place of Thermole.             |

The card also takes `tap_action` and `hold_action`, like every Boberopia card. Numbers follow
the number format of your Home Assistant profile. A thermostat in `heat_cool` with a low and a
high setpoint shows the range under the target, and the whole range counts as on target.

## Example

```yaml
type: custom:boberopia-setpoint
entity: sensor.example_humidity
target_entity: select.example_target_humidity
title: Humidity
source: relative humidity
min: 20
max: 80
unit: '%'
tolerance: 5
direction: below
tap_action:
  action: more-info
```

## What the creature does

- **Works with the thermostat.** While `hvac_action` on `entity` or `target_entity` is
  `heating` or `cooling`, Thermole is busy and walks along the card's top edge.
- **Sleeps when off.** With the device `off` (or its `hvac_action` off) it sleeps, parked.
- **Worries when far off.** When the value is far off target (coral), it is worried.
  Otherwise it is happy and parked.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id. A card with no `entity` has
  no creature.

With reduced motion turned on in the system, the creature stays parked and still.

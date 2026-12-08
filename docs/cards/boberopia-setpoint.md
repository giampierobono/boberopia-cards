# boberopia-setpoint

A value against its target on a scale, with a tolerance band and a verdict. Read-only.

![A boberopia-setpoint: Thermole on top, the current temperature 16 °C, the target 18 °C, a tolerance bar with a marker and an On target pill](../images/setpoint.png)

The current value is big on the left and the target on the right; the scale below has the
tolerance band in mint, the value's fill and a flag on the target. Thermole lives on the card.
The strategy uses it for thermostats.

## Options

| Option             | Type                       | Default     | Description                                                                                                                                                              |
| ------------------ | -------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entity`           | entity                     | —           | The current value. Without a numeric value the verdict is `No data`.                                                                                                     |
| `target_entity`    | entity                     | none        | Entity that gives the target (a number, a select or a thermostat). Ignored when `target` is set.                                                                         |
| `title`            | string                     | `Setpoint`  | Title line.                                                                                                                                                              |
| `source`           | string                     | —           | Muted text at the right of the title.                                                                                                                                    |
| `attribute`        | string                     | state       | Read this attribute of `entity` instead of its state.                                                                                                                    |
| `target_attribute` | string                     | state       | Read this attribute of `target_entity` instead of its state.                                                                                                             |
| `target`           | number                     | none        | Fixed target. Without any target the verdict is `No target`.                                                                                                             |
| `min`              | number                     | `0`         | Left end of the scale.                                                                                                                                                   |
| `max`              | number                     | `100`       | Right end of the scale.                                                                                                                                                  |
| `unit`             | string                     | entity unit | Text after the numbers.                                                                                                                                                  |
| `tolerance`        | number                     | `5`         | Distance from the target that still counts as on target. Twice it is the coral level.                                                                                    |
| `decimals`         | number                     | `0`         | Decimals of the numbers.                                                                                                                                                 |
| `direction`        | `below`, `above` or `both` | `both`      | Which readings count as off target. `below`: the value should stay at or below the target, so only readings above it are off; `above`: the reverse; `both`: either side. |
| `creature`         | string                     | —           | Optional. A creature id (such as `dampling`) to live on the card in place of Thermole.                                                                                   |

The fill is green within `tolerance` of the target, yellow up to twice that, and coral beyond. The verdict says whether the value is on target, above it or below it. Numbers follow the number format of your Home Assistant profile.

A thermostat in `heat_cool` mode has no single `temperature`, only `target_temp_low` and `target_temp_high`. When `target_attribute` is `temperature`, that attribute is missing and both of those attributes are numbers, the card uses their midpoint as the target. It shows the range as `low–high` under the target and, unless you set `tolerance`, uses half the span as the tolerance, so a reading inside the range is on target.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-setpoint
entity: sensor.example_temperature
target: 21
min: 10
max: 30
tolerance: 1
decimals: 1
```

```yaml
type: custom:boberopia-setpoint
entity: sensor.example_humidity
target_entity: select.example_target_humidity
title: Humidity
source: relative humidity
min: 20
max: 80
unit: '%'
direction: below
creature: dampling
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and is not tappable.

## Editor fields

`entity`, `target_entity`, `title`, `source`, `attribute`, `target_attribute`, `target`, `min`, `max`, `unit`, `tolerance`, `decimals`, `direction`. `creature` is edited in YAML.

## Creature

**Thermole, #007**, lives on the card.

- **Works with the thermostat.** While `hvac_action` on `entity` or `target_entity` is
  `heating` or `cooling`, Thermole is busy and walks along the card's top edge, with warm wavy
  lines rising beside it.
- **Sleeps when off.** With the device `off` (or its `hvac_action` off) it sleeps, parked.
- **Worries when far off.** When the value is far off target (coral), it is worried.
  Otherwise it is happy and parked.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id. A card with no `entity` has
  no creature.

With reduced motion turned on in the system, the creature stays parked and still.

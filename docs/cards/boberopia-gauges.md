# Boberopia Gauges

`custom:boberopia-gauges`

A list of gauges as energy bars. Each bar fills green while its value is fine, turns yellow at
its `warn` threshold and coral at its `bad` threshold, and stays empty and beige without a value.
An optional footer below shows more values in one line. Peeplet, the gauge seedling, lives on
the card for the first gauge's entity, with its belly needle on the first gauge's value.

## Options

| Option     | Type   | Default  | Description                                                                           |
| ---------- | ------ | -------- | ------------------------------------------------------------------------------------- |
| `title`    | string | `Gauges` | The title.                                                                            |
| `source`   | string |          | A short muted line on the right of the title.                                         |
| `items`    | list   |          | Required. The gauges, in order. See below.                                            |
| `footer`   | list   |          | Values shown under the gauges. See below.                                             |
| `creature` | string |          | Optional. A creature id (such as `thermole`) to live on the card in place of Peeplet. |

The card also takes `entity`, `tap_action` and `hold_action`, like every Boberopia card. The
gauges themselves are edited in YAML (the code editor).

### Gauge items

| Option   | Type   | Default | Description                                                               |
| -------- | ------ | ------- | ------------------------------------------------------------------------- |
| `entity` | string |         | Required. A numeric entity.                                               |
| `label`  | string |         | The label before the bar.                                                 |
| `max`    | number | `100`   | The value of a full bar.                                                  |
| `unit`   | string | `%`     | The unit after the value.                                                 |
| `warn`   | number |         | At or past this value the bar is yellow. Leave it blank for no threshold. |
| `bad`    | number |         | At or past this value the bar is coral. Leave it blank for no threshold.  |
| `invert` | bool   | `false` | Low is bad: the thresholds count downwards (for example a filter's life). |

### Footer entries

| Option     | Type   | Description                                                                         |
| ---------- | ------ | ----------------------------------------------------------------------------------- |
| `label`    | string | The muted label.                                                                    |
| `entity`   | string | One entity.                                                                         |
| `entities` | list   | Several entities, shown side by side.                                               |
| `unit`     | string | Text after the values.                                                              |
| `format`   | string | `rate` shows a byte rate (`1.5 KB/s`).                                              |
| `decimals` | number | The number of decimals.                                                             |
| `cls`      | string | A markup colour class for the values: `g`, `c`, `a`, `r`, `d` or `w` (the default). |

The colour classes take the Boberopia hues: `g` leaf green, `c` sky blue, `a` warm orange, `r`
coral (bold), `d` muted and `w` ink. A config written for the terminal set keeps its meaning.
Numbers follow the number format of your Home Assistant profile.

## Example

```yaml
type: custom:boberopia-gauges
title: Vitals
source: every 30s
items:
  - entity: sensor.example_cpu
    label: CPU
    warn: 70
    bad: 90
  - entity: sensor.example_temperature
    label: TEMP
    max: 90
    unit: °C
    warn: 65
    bad: 75
footer:
  - label: LOAD
    entities:
      - sensor.example_load_1m
      - sensor.example_load_5m
```

## What the creature does

- **Watches the gauges.** It is happy while every gauge is fine or yellow, and worried when any
  gauge reaches its `bad` threshold. It stays parked on the right and does not walk.
- **Goes grey when offline.** With the first gauge's entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

A card with no items has no creature. With reduced motion turned on in the system, the
creature stays still.

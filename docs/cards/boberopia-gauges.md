# boberopia-gauges

List of gauges as energy bars with warn and bad thresholds, and an optional footer of values.

![A boberopia-gauges card: Peeplet on top, and green bars for temperature, humidity, power and CO2 with their values](../images/gauges.png)

Each bar fills green while its value is fine, turns yellow at its `warn` threshold and coral at
its `bad` threshold, and stays empty and beige without a value. Peeplet, the gauge seedling,
lives on the card and follows the first gauge's entity, with its belly needle on that value.

## Options

| Option     | Type   | Default  | Description                                                                           |
| ---------- | ------ | -------- | ------------------------------------------------------------------------------------- |
| `title`    | string | `Gauges` | Title line.                                                                           |
| `source`   | string | —        | Muted text at the right of the title.                                                 |
| `items`    | list   | —        | Required list of gauges, in order; see below.                                         |
| `footer`   | list   | none     | Values shown under the gauges; see below. Must be a list.                             |
| `creature` | string | —        | Optional. A creature id (such as `thermole`) to live on the card in place of Peeplet. |

Each item of `items`:

| Option   | Type    | Default | Description                                                                   |
| -------- | ------- | ------- | ----------------------------------------------------------------------------- |
| `entity` | entity  | —       | Required. Its state is read as a number; a non-number shows `--`.             |
| `label`  | string  | —       | The label before the bar.                                                     |
| `max`    | number  | `100`   | The value of a full bar.                                                      |
| `unit`   | string  | `%`     | The unit after the value.                                                     |
| `warn`   | number  | none    | Threshold of the yellow level.                                                |
| `bad`    | number  | none    | Threshold of the coral level.                                                 |
| `invert` | boolean | `false` | `true` turns the thresholds into lower bounds: the level applies at or below. |

Each item of `footer`:

| Option     | Type             | Default | Description                                                           |
| ---------- | ---------------- | ------- | --------------------------------------------------------------------- |
| `label`    | string           | —       | The muted label before the value.                                     |
| `entity`   | entity           | —       | Entity whose state is shown.                                          |
| `entities` | list of entities | —       | Several entities, shown side by side; takes precedence over `entity`. |
| `unit`     | string           | —       | Text after the value.                                                 |
| `format`   | `text` or `rate` | `text`  | `rate` formats a number as a data rate (`1,5 KB/s`).                  |
| `cls`      | colour class     | `w`     | One of `g` `c` `a` `r` `d` `w`.                                       |
| `decimals` | number           | —       | Decimals of the value, for `text`.                                    |

The colour classes (`cls`) take the Boberopia hues of the [markup vocabulary](../../README.md#markup-vocabulary): `g` leaf ink, `c` deep sky, `a` heat ink, `r` alert coral (bold), `d` muted and `w` ink (bold). Numbers (the bar value, the footer) follow the Home Assistant profile's number format; see [Numbers and dates](../../README.md#numbers-and-dates).

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-gauges
items:
  - entity: sensor.example_cpu
    label: CPU
    warn: 70
    bad: 90
```

```yaml
type: custom:boberopia-gauges
title: Vitals
source: every 30s
items:
  - entity: sensor.example_cpu
    label: CPU
    warn: 70
    bad: 90
  - entity: sensor.example_battery
    label: Battery
    warn: 30
    bad: 15
    invert: true
footer:
  - label: Load
    entity: sensor.example_load
    decimals: 2
  - label: Net
    entities: [sensor.example_down, sensor.example_up]
    format: rate
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and bars are not tappable.

## Editor fields

`title`, `source`. `items`, `footer` and `creature` are edited in YAML.

## Creature

**Peeplet, #009**, lives on the card: the gauges card is its own, so it wins over any creature
the first gauge's entity would call (use `creature` to change it).

- **Watches the gauges.** It is happy while every gauge is fine or yellow, and worried when any
  gauge reaches its `bad` threshold. Its belly needle follows the first gauge. Gauges never make
  it busy, so it stays parked on the right and does not walk.
- **Goes grey when offline.** With the first gauge's entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

A card with no items has no creature. With reduced motion turned on in the system, the
creature stays still.

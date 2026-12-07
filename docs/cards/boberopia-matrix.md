# boberopia-matrix

Number table: one row per metric with its creature head, one small brick per period.

![A boberopia-matrix: rows for temperature and humidity with creature heads, and columns now, battery and CO2 as value cells](../images/matrix.png)

Each row starts with the head of its first entity's creature and its label, then one small brick
per cell, its number coloured by the row's `cls`. On a wide card the column names head the
table; on a narrow one (under 420px) each brick carries its column name and the bricks wrap.

## Options

| Option     | Type            | Default | Description                                         |
| ---------- | --------------- | ------- | --------------------------------------------------- |
| `title`    | string          | `Stats` | Title line.                                         |
| `source`   | string          | —       | Muted text at the right of the title.               |
| `columns`  | list of strings | —       | Required column headings.                           |
| `rows`     | list            | —       | Required list of rows; see below. May be empty.     |
| `creature` | string          | —       | Optional. A creature id whose head every row shows. |

Each item of `rows`:

| Option     | Type             | Default | Description                                                                         |
| ---------- | ---------------- | ------- | ----------------------------------------------------------------------------------- |
| `label`    | string           | —       | Text at the left of the row, shown as typed.                                        |
| `entities` | list of entities | —       | Required. One entity per column, in order. Use `null` to leave a cell empty (`--`). |
| `unit`     | string           | none    | Small text after each number.                                                       |
| `scale`    | number           | `1`     | Multiplies each value.                                                              |
| `decimals` | number           | `0`     | Decimals of each value.                                                             |
| `cls`      | colour class     | `w`     | One of `g` `c` `a` `r` `d` `w`: leaf, sky, warm, coral, muted or ink.               |

A cell whose state is not a number shows `--` on a beige brick. Numbers follow your Home Assistant profile's number format. A long label or number is cut with an ellipsis and shown in full on hover.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-matrix
title: Energy
columns: [Today, Week]
rows:
  - label: House
    entities: [sensor.example_house_today, sensor.example_house_week]
    unit: kWh
    decimals: 1
```

```yaml
type: custom:boberopia-matrix
title: Activity
source: example deltas
columns: [Today, Week, Month]
rows:
  - label: Meals
    entities:
      - sensor.example_meals_today
      - sensor.example_meals_week
      - sensor.example_meals_month
    cls: g
  - label: VPN
    entities: [sensor.example_vpn_down, null, null]
    unit: Mbps
    cls: c
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and cells are not tappable.

## Editor fields

`title`, `source`. `columns`, `rows` and `creature` are edited in YAML.

## Creature

A head at the start of every row.

- **Pick themselves** from each row's first entity (Blockle when nothing fits), or `creature`
  for every row.
- **Happy while the row has a number**, grey when none of its cells has one.
- **Pop once when their mood changes**, and never move otherwise. With reduced motion turned
  on in the system, they do not pop.

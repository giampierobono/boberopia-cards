# Boberopia Matrix

`custom:boberopia-matrix`

A table of numbers, one row per metric and one column per period. Each row starts with the head
of its first entity's creature and its label, then one small brick per cell, its number coloured
by the row's `cls`. A cell without a number shows `--` on a beige brick; a row with no number at
all has a grey head. On a wide card the column names head the table; on a narrow one (under
420px) each brick carries its column name and the bricks wrap. Cells are passive.

## Options

| Option     | Type            | Default | Description                                         |
| ---------- | --------------- | ------- | --------------------------------------------------- |
| `title`    | string          | `Stats` | The title.                                          |
| `source`   | string          |         | Muted text at the right of the title.               |
| `columns`  | list of strings |         | Required. The column names.                         |
| `rows`     | list            |         | Required. The rows; see below.                      |
| `creature` | string          |         | Optional. A creature id whose head every row shows. |

Each item of `rows`:

| Option     | Type             | Default | Description                                                    |
| ---------- | ---------------- | ------- | -------------------------------------------------------------- |
| `label`    | string           |         | The row's label, shown as typed.                               |
| `entities` | list of entities |         | Required. One entity per column; leave an item empty for none. |
| `unit`     | string           |         | Text after each number.                                        |
| `scale`    | number           | `1`     | Multiplies each number.                                        |
| `decimals` | number           | `0`     | The decimals of each number.                                   |
| `cls`      | `g c a r d w`    | `w`     | The number colour: leaf, sky, warm, coral, muted or ink.       |

Numbers follow your Home Assistant profile's number format. A long label or number is cut with
an ellipsis and shown in full on hover.

## Example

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
```

## What the heads do

- **Pick themselves** from each row's first entity (Blockle when nothing fits), or `creature`.
- **Happy while the row has a number**, grey when none of its cells has one.
- **Pop once when their mood changes**, and never move otherwise.

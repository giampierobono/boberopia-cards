# Boberopia Key/Value

`custom:boberopia-kv`

A list of labels and values: the title and source on top, then one row per value with the label
on the left and the value on the right. A good value is leaf green, a bad one coral and bold, and
an unavailable or missing one muted. The first row carries the head of its entity's creature. A
tap on a row (or Enter or Space on it) opens that row's entity.

## Options

| Option     | Type   | Default  | Description                                             |
| ---------- | ------ | -------- | ------------------------------------------------------- |
| `title`    | string | `Status` | The title.                                              |
| `source`   | string |          | Muted text at the right of the title.                   |
| `rows`     | list   |          | Required. The rows; see below. It may be empty.         |
| `creature` | string |          | Optional. A creature id whose head the first row shows. |

Each item of `rows`:

| Option      | Type                   | Default | Description                                                                                                          |
| ----------- | ---------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| `entity`    | entity                 |         | Required. The entity to show.                                                                                        |
| `label`     | string                 |         | Required. The text at the left of the row.                                                                           |
| `attribute` | string                 |         | Show this attribute instead of the state. A missing attribute shows `--`.                                            |
| `format`    | `ago`, `date` or `raw` |         | `ago` shows a timestamp as time elapsed (`5m ago`), `date` as a date and time in your profile, `raw` the text as is. |
| `scale`     | number                 | `1`     | Multiplies a numeric value.                                                                                          |
| `decimals`  | number                 | `0`     | The decimals of a numeric value. Setting `scale` or `decimals` turns on number formatting.                           |
| `unit`      | string                 | entity  | Text after the value. Defaults to the entity's unit; empty for attributes, `ago` and `date`.                         |
| `good`      | list of strings        |         | States shown in leaf green.                                                                                          |
| `bad`       | list of strings        |         | States shown in coral.                                                                                               |

Numbers follow your Home Assistant profile's number format (`21,5`, `1.234`). Without `format`,
text values show underscores as spaces, with a capital first letter. A long label or value is cut
with an ellipsis and shown in full on hover.

## Example

```yaml
type: custom:boberopia-kv
title: Server
rows:
  - entity: sensor.example_uptime
    label: Uptime
  - entity: binary_sensor.example_online
    label: Online
    good: ['on']
    bad: ['off']
  - entity: sensor.example_backup
    label: Last backup
    format: ago
```

## What the head does

- **Picks itself.** An explicit `creature` wins, then the one that fits the first row's entity
  (Blockle when nothing fits).
- **Follows the first row:** happy when it is fine or good, worried when it is bad, grey when it
  is unavailable or missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

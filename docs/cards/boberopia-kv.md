# boberopia-kv

Key/value list: one row per entity, with a coloured value and the first row's creature head; tap a row to open the entity.

![A boberopia-kv card: a Status title and rows of label and value; Thermole's head on the temperature row, coral and green for the alert and fine states](../images/kv.png)

A good value is leaf green, a bad one coral and bold, and an unavailable or missing one muted.
The strategy uses it for sensors without a unit.

## Options

| Option     | Type   | Default  | Description                                             |
| ---------- | ------ | -------- | ------------------------------------------------------- |
| `title`    | string | `Status` | Title line.                                             |
| `source`   | string | —        | Muted text at the right of the title.                   |
| `rows`     | list   | —        | Required list of rows; see below. May be empty.         |
| `creature` | string | —        | Optional. A creature id whose head the first row shows. |

Each item of `rows`:

| Option      | Type                   | Default | Description                                                                                                                                                                                                                             |
| ----------- | ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `entity`    | entity                 | —       | Required. The entity to show.                                                                                                                                                                                                           |
| `label`     | string                 | —       | Required. Text at the left of the row.                                                                                                                                                                                                  |
| `attribute` | string                 | none    | Show this attribute instead of the state. A missing attribute shows `--`.                                                                                                                                                               |
| `format`    | `ago`, `date` or `raw` | none    | `ago` shows a timestamp as time elapsed (`5m ago`), `date` as a date and time in your profile's format (`30/11/2026 14:05`; a date-only `2026-11-30` shows no time; epoch seconds or milliseconds work), `raw` keeps the text as it is. |
| `scale`     | number                 | `1`     | Multiplies a numeric value.                                                                                                                                                                                                             |
| `decimals`  | number                 | `0`     | Decimals of a numeric value. Setting `scale` or `decimals` turns on number formatting.                                                                                                                                                  |
| `unit`      | string                 | entity  | Text after the value. Defaults to the entity's unit; empty for attributes, `ago` and `date`.                                                                                                                                            |
| `good`      | list of strings        | none    | States shown in leaf green.                                                                                                                                                                                                             |
| `bad`       | list of strings        | none    | States shown in coral.                                                                                                                                                                                                                  |

Numeric states (a `sensor` with a unit or state class, `number`, `input_number`, `counter`), number attributes and `scale`/`decimals` values follow the Home Assistant profile's number format (`21,5`, `1.234`); text states that look numeric (a year, a port, a version) and `format: raw` rows are left as they are. See [Numbers and dates](../../README.md#numbers-and-dates). Without `format`, text values show underscores as spaces, with a capital first letter. A long label or value is cut with an ellipsis and shown in full on hover.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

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
```

```yaml
type: custom:boberopia-kv
rows:
  - entity: sensor.example_backup
    label: Last backup
    format: ago
  - entity: sensor.example_disk
    label: Disk
    scale: 0.001
    decimals: 1
    unit: GB
```

## Tap and hold

The card has no `tap_action` or `hold_action`. Tapping a row (or pressing Enter or Space on it) opens the more-info dialog of that row's entity.

## Editor fields

`title`, `source`. `rows` and `creature` are edited in YAML.

## Creature

A head on the first row only, so a long list stays light.

- **Picks itself.** An explicit `creature` wins, then the one that fits the first row's entity
  (Blockle when nothing fits).
- **Follows the first row:** happy when it is fine or good, worried when it is bad, grey when it
  is unavailable or missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

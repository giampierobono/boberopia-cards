# boberopia-countdown

Appliance timer: Tockle's head beside the time left, an energy bar that drains from the total, the device status and optional detail rows.

![A boberopia-countdown: Tockle's head, 42 min left, a draining green bar, the status Running and a power row](../images/countdown.png)

While it runs, the time shows in minutes (`25 min left`) or from an hour up as `1:35 h:mm left`,
and the bar is green. In the last 10% of the total the bar turns coral. In an idle state it reads
`Idle`; when the time is up it reads `Done`; while the status is unavailable it reads `Off`,
`No signal` and a coral `Offline`.

## Options

| Option             | Type            | Default                  | Description                                                                                                                                   |
| ------------------ | --------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`            | string          | `Timer`                  | Title line.                                                                                                                                   |
| `source`           | string          | —                        | Muted text at the right of the title.                                                                                                         |
| `remaining_entity` | entity          | —                        | Minutes left, read from its state.                                                                                                            |
| `total_entity`     | entity          | —                        | Total minutes; the bar shows the time left against it.                                                                                        |
| `status_entity`    | entity          | —                        | Device status text. `unavailable` and `unknown` show Offline.                                                                                 |
| `idle`             | list of strings | `off`, `idle`, `standby` | Statuses (case-insensitive) that mean idle: the card reads Idle.                                                                              |
| `rows`             | list            | none                     | Detail rows, each with `entity` (required), `label` and `unit` (default: the entity's unit). A row shows its state, or `--` when unavailable. |
| `creature`         | string          | `tockle`                 | Optional. A creature id whose head shows beside the time.                                                                                     |

Row labels show as you typed them; values show in sentence case, and numeric states (a sensor with a unit, a number) follow the Home Assistant profile's number format. The card reads Done when the device is neither idle nor running. `idle` and `rows` must be lists.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-countdown
title: Washer
remaining_entity: sensor.example_washer_remaining
total_entity: sensor.example_washer_total
status_entity: sensor.example_washer_status
```

```yaml
type: custom:boberopia-countdown
title: Cook timer
source: fryer
remaining_entity: sensor.example_time_left
total_entity: number.example_target_time
status_entity: sensor.example_status
idle: [Off, Idle, Cooking Completed]
rows:
  - label: Program
    entity: select.example_mode
  - label: Weight
    entity: number.example_weight
    unit: g
```

## Tap and hold

The card has no `tap_action` or `hold_action`. A tap on a detail row (or Enter or Space on it) opens that row's more-info dialog.

## Editor fields

`title`, `source`, `remaining_entity`, `total_entity`, `status_entity`. `idle`, `rows` and `creature` are edited in YAML.

## Creature

**Tockle, #013**, sits beside the time as a head and follows the timer.

- **Busy while it runs**, worried in the last 10% of the total, asleep when idle, happy when
  done, grey when offline.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned on,
  it does not pop.
- **Can be swapped.** `creature` shows another creature's head by id.

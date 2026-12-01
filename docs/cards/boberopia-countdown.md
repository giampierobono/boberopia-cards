# Boberopia Countdown

`custom:boberopia-countdown`

A timer for an appliance: Tockle's head beside the time left, an energy bar that drains from the
total, the device status and detail rows. While it runs, the time shows in minutes (`25 min
left`) or from an hour up as `1:35 h:mm left`, the bar is green and Tockle is busy. In the last
10% of the total the bar turns coral and Tockle worries. In an idle state it reads `Idle` and
Tockle sleeps; when the time is up it reads `Done` and Tockle is happy; while the status is
unavailable it reads `Off`, `No signal` and a coral `Offline`.

A tap on a detail row (or Enter or Space on it) opens that row's entity.

## Options

| Option             | Type            | Default                | Description                                                                          |
| ------------------ | --------------- | ---------------------- | ------------------------------------------------------------------------------------ |
| `title`            | string          | `Timer`                | The title.                                                                           |
| `source`           | string          |                        | Muted text at the right of the title.                                                |
| `remaining_entity` | entity          |                        | Minutes left.                                                                        |
| `total_entity`     | entity          |                        | Total minutes; the bar shows the time left against it.                               |
| `status_entity`    | entity          |                        | The device status. Unavailable or unknown is offline.                                |
| `idle`             | list of strings | `[off, idle, standby]` | Statuses that mean idle (any case).                                                  |
| `rows`             | list            |                        | Detail rows: `entity` (required), `label` and `unit` (the entity's unit by default). |
| `creature`         | string          | `tockle`               | Optional. A creature id whose head shows beside the time.                            |

Row labels show as you typed them; values show in sentence case, numbers in your profile's
format. A missing value shows `--`.

## Example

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

## What the head does

- **Tockle, #013**, follows the timer: busy while it runs, worried in the last 10%, asleep when
  idle, happy when done, grey when offline.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned on,
  it does not pop.

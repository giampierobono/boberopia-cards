# Boberopia Event Log

`custom:boberopia-event-log`

A log of state changes read from the `events` attribute of a sensor, newest first. Each row has
a status bullet, the time with seconds, the name and the change from → to. A day label sits
where the day changes. The title row counts the events and says how long ago the newest one
was. The log scrolls inside its box (up to 420px tall). On a narrow card (under 400px) the time
moves to the right of the name and the change folds under it. Rows are passive.

## Options

| Option     | Type   | Default     | Description                                                                 |
| ---------- | ------ | ----------- | --------------------------------------------------------------------------- |
| `entity`   | entity | required    | A sensor whose `events` attribute is a list of `{t, id, name, from, to}`.   |
| `title`    | string | `Event log` | The title, shown as written; an empty title shows the default.              |
| `rows`     | number | `25`        | How many events to show (1 to 200).                                         |
| `quiet`    | list   |             | Entity id prefixes whose `off` is normal: those rows stay quiet, not coral. |
| `creature` | string |             | Optional. A creature id to live on the card instead of Quillow.             |

`quiet` is edited in YAML (use the code editor). The events are newest first; `t` is an ISO
time, and an item without a valid `t` is skipped.

The new state sets the bullet and its colour: leaf green for `on`, `none`, `home`, `running`
and `ok`; coral (bold, on a peach row) for `off`; beige for a quiet `off`; butter otherwise.
States read in sentence case (`Not home`), numbers follow your Home Assistant profile, and a
missing state shows `—`. The time and the day label follow your profile too. A row with no
name or id shows `?`. With no event the card says `Waiting for the first state change`.

## Example

```yaml
type: custom:boberopia-event-log
entity: sensor.example_event_log
title: Event log
rows: 30
quiet:
  - binary_sensor.example_peer_
```

## What the creatures do

- **Quillow lives on the card.** It is happy while the log has events and asleep while it waits
  for the first one. It stays parked on the right and does not walk.
- **Goes grey when offline.** With the sensor missing or unavailable it says
  `<name>: I can't read the log`; with the state unknown it stays grey and quiet.
- **Rows have a bullet, not a head.** The log names each entity but not its kind, so a small
  coloured bullet stands for the new state, and many rows stay light.
- **Can be swapped.** `creature` picks another creature by id.

With reduced motion turned on in the system, the creature stays still.

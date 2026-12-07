# boberopia-event-log

Log of state changes, one row per event with a status bullet and day labels; it scrolls inside its box.

![A boberopia-event-log: Quillow on top, events grouped under day pills, each with its time, name and from-to states; a bad change in peach](../images/event-log.png)

The time of each row (with seconds) and the day labels follow your Home Assistant profile's language and time format, and numeric `from` and `to` values its number format; see [Numbers and dates](../../README.md#numbers-and-dates).

Advanced card: the `events` attribute shape is in [data formats](../data-formats.md#boberopia-event-log).

Each row has a status bullet, the time, the name and the change from → to. The title row counts
the events and says how long ago the newest one was. The log scrolls inside its box (up to 420px
tall). On a narrow card (under 400px) the time moves to the right of the name and the change
folds under it.

## Options

| Option     | Type            | Default     | Description                                                                                     |
| ---------- | --------------- | ----------- | ----------------------------------------------------------------------------------------------- |
| `entity`   | entity          | —           | Required. Sensor with an `events` attribute: a list of `{t, id, name, from, to}`, newest first. |
| `title`    | string          | `Event log` | Title line, shown as written; an empty title shows the default.                                 |
| `rows`     | number          | `25`        | How many events to show, newest first (1 to 200).                                               |
| `quiet`    | list of strings | none        | Entity id prefixes whose `off` is normal: such a row stays quiet instead of coral.              |
| `creature` | string          | —           | Optional. A creature id to live on the card instead of Quillow.                                 |

`quiet` must be a list of strings. The new state sets the bullet and its colour: leaf green for `on`, `none`, `home`, `running` and `ok`; coral (bold, on a peach row) for `off`; beige for a quiet `off`; butter otherwise. Events without a valid ISO `t` are dropped. States read in sentence case (`Not home`), a missing state shows `—`, and a row with no name or id shows `?`. With no event the card says `Waiting for the first state change`.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-event-log
entity: sensor.example_event_log
```

```yaml
type: custom:boberopia-event-log
entity: sensor.example_event_log
title: Activity
rows: 40
quiet:
  - light.
  - media_player.
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and rows are not tappable. The "how long ago" text stays current on the shared clock.

## Editor fields

`title`, `entity`, `rows`. `quiet` and `creature` are edited in YAML.

## Creature

**Quillow, #015**, lives on the card and writes everything down.

- **Keeps the log.** Quillow is happy while the log has events and asleep while it waits for
  the first one. It stays parked on the right and does not walk.
- **Goes grey when offline.** With the sensor missing or unavailable it says
  `<name>: I can't read the log`; with the state unknown it stays grey and quiet.
- **Rows have a bullet, not a head.** The log names each entity but not its kind, so a small
  coloured bullet stands for the new state, and many rows stay light.
- **Can be swapped.** `creature` picks another creature by id.

With reduced motion turned on in the system, the creature stays still.

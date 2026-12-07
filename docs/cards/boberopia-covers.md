# boberopia-covers

Rows of covers as little windows, each with a position bar, Open / Stop / Close bricks and optional Auto and lock toggles.

![A boberopia-covers card: Rollipede on top, and two shutters, each with a garden window, its position bar and up, stop and down buttons](../images/covers.png)

Every row is a little window: the shutter covers as much of the glass as the cover is closed,
and a small Rollipede head rides on its bottom rail. Rollipede itself lives on the card's top
edge.

## Layouts

- **`medium`** (the default) keeps each row short, about 90px on a 360px card. A smaller window
  sits on the left. On the right are the row name with the position (or the status, such as
  `Closed`, `Opening… 30%` or `Offline`), the energy bar, and one line of controls: the ▲ ■ ▼
  buttons, then the Auto and lock chips. On a narrow card the buttons move under the window
  and share its width, and the chips take a line of their own.
- **`big`** gives every row a large window with a column of worded buttons (`▲ Open`,
  `■ Stop`, `▼ Close`) beside it, and the bar and toggles below.

## Options

| Option   | Type   | Default    | Description                                                                |
| -------- | ------ | ---------- | -------------------------------------------------------------------------- |
| `title`  | string | `Shutters` | The subtitle under the Rollipede identity line.                            |
| `source` | string | —          | Plain text or a Home Assistant template, shown after the title (`· text`). |
| `rows`   | list   | —          | Required list of cover rows; see below.                                    |
| `layout` | string | `medium`   | `medium` or `big` (see Layouts); any other value is medium.                |

Each item of `rows`:

| Option        | Type   | Default     | Description                                                                                  |
| ------------- | ------ | ----------- | -------------------------------------------------------------------------------------------- |
| `label`       | string | entity name | Row name. Without it the row shows the cover's friendly name, else its entity id.            |
| `entity`      | entity | —           | Required. A `cover` entity.                                                                  |
| `auto_entity` | entity | none        | Adds an Auto toggle that toggles this entity; lit while it is `on`.                          |
| `lock_entity` | entity | none        | Adds a lock toggle that toggles this entity. While it is `on`, the row's cover buttons rest. |

Open is disabled at 100%, Close at 0%; all three are disabled for an unavailable cover. The position comes from `current_position`, else 100 for `open` and 0 for `closed`. The toggles stay usable while the row is locked or offline.

The card takes no `creature` option: Rollipede is the only shutter creature.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-covers
rows:
  - label: Living room
    entity: cover.example_living_room
```

```yaml
type: custom:boberopia-covers
title: Upstairs
layout: big
source: "{{ states('sensor.example_wind') }} km/h"
rows:
  - label: Bedroom
    entity: cover.example_bedroom
    auto_entity: input_boolean.example_bedroom_auto
    lock_entity: switch.example_bedroom_lock
  - label: Study
    entity: cover.example_study
```

## Tap and hold

The card has no `tap_action` or `hold_action`. A tap on a row's name opens that cover's more-info dialog. The buttons call `cover.open_cover`, `cover.stop_cover` and `cover.close_cover`; Auto and lock call `toggle` (`switch.toggle` for a `switch` entity, `homeassistant.toggle` otherwise).

## Editor fields

`title`, `source`. `rows` and `layout` are edited in YAML.

## Creature

**Rollipede, #004**, lives on the card.

- **Peeks over the card.** Rollipede lives on the top edge of the card and stretches out as
  the shutters close: its body follows the average position of every row, curling up into a
  ball when they are all open.
- **Walks along the card.** When it is happy it strolls slowly from one end of the top edge to
  the other and back, stopping halfway to look around and blinking now and then. While a
  shutter moves it is busy and hurries back and forth. It is the only resident that strolls
  while happy; on every other card only a busy resident walks. Asleep, worried or offline, it
  stays at its spot on the right: asleep it breathes softly, and worried it stays put so its
  speech bubble does not have to follow it.
- **Shows how the shutters are doing.** It is busy while any shutter moves, happy when one is
  open, asleep when all are closed, worried when a shutter is offline and grey when none
  answers.
- **Talks when something is wrong.** When a cover is unavailable or missing, it says so in a
  speech bubble, for example `Bedroom: I can't reach this shutter`. A cover that is merely
  unknown shows offline but stays quiet. Screen readers announce the bubble.
- **Rides every shutter.** A small Rollipede head sits on each shutter's bottom rail and
  dozes while the shutter is closed.

With reduced motion turned on in the system, the shutters and Rollipede jump to their new
position instead of gliding, and Rollipede stays at its spot on the right without walking.

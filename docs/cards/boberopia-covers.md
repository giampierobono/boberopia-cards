# Boberopia Covers

`custom:boberopia-covers`

Shutters, blinds and other covers, one row each. Every row is a little window: the shutter
covers as much of the glass as the cover is closed, and a small Rollipede head rides on its
bottom rail. Each row also has the Open, Stop and Close brick buttons, an energy bar with the
status and the position, and the optional Auto and lock toggles.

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
| `source` | string |            | Plain text or a Home Assistant template, shown after the title (`· text`). |
| `rows`   | list   | required   | The covers, one row each (see below).                                      |
| `layout` | string | `medium`   | `medium` or `big` (see Layouts); any other value is medium.                |

Rows are edited in YAML (use the code editor). Each row takes:

| Row option    | Type   | Description                                                                               |
| ------------- | ------ | ----------------------------------------------------------------------------------------- |
| `entity`      | string | Required. The `cover.*` entity.                                                           |
| `label`       | string | The row name. Defaults to the cover's friendly name, then its entity id.                  |
| `auto_entity` | string | A `switch` or `input_boolean` shown as the Auto toggle (lit while on).                    |
| `lock_entity` | string | A `switch` or `input_boolean` that locks the row: while it is on, the cover buttons rest. |

Tapping a row name opens the cover's more-info dialog. The toggles call `switch.toggle` for
a `switch.*` entity and `homeassistant.toggle` for anything else; they stay usable while the
row is locked or offline.

## Example

```yaml
type: custom:boberopia-covers
title: Upstairs
layout: medium
source: "{{ 'Follows the sun' if is_state('input_boolean.sun_mode', 'on') else 'Manual' }}"
rows:
  - label: Bedroom
    entity: cover.bedroom
    auto_entity: input_boolean.bedroom_auto
    lock_entity: switch.bedroom_lock
  - label: Study
    entity: cover.study
```

## What Rollipede does

- **Peeks over the card.** Rollipede lives on the top edge of the card and stretches out as
  the shutters close: its body follows the average position of every row, curling up into a
  ball when they are all open.
- **Walks along the card.** When it is happy it strolls slowly from one end of the top edge to
  the other and back, stopping halfway to look around and blinking now and then. While a
  shutter moves it hurries back and forth. Asleep, worried or offline, it stays at its spot on
  the right: asleep it breathes softly, and worried it stays put so its speech bubble does not
  have to follow it.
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

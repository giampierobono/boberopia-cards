# Boberopia Select

`custom:boberopia-select`

A segmented selector for `select` and `input_select` entities. The head of a creature, the name
and the current option sit on top; below, one brick per option, wrapping onto more rows when
they do not fit. The current option's brick is butter. A tap on a brick selects that option, and
a tap on the name opens more-info. While the entity is unavailable every brick is beige and
disabled, and the current option shows in coral.

## Options

| Option     | Type            | Default        | Description                                                                             |
| ---------- | --------------- | -------------- | --------------------------------------------------------------------------------------- |
| `entity`   | entity          |                | Required. A `select` or `input_select` entity. Without it the card shows No entity.     |
| `name`     | string          | friendly name  | The heading. Defaults to the friendly name, then the entity id.                         |
| `options`  | list of strings | entity options | The options to show, in order. Defaults to the entity's `options` attribute.            |
| `min`      | string          | `88px`         | The minimum width of an option brick, any CSS length. Bricks wrap when they do not fit. |
| `creature` | string          |                | Optional. A creature id whose head the card shows.                                      |

Underscores in options show as spaces. Options you typed, in `options` or on an `input_select`,
otherwise show as written (`iPhone` stays `iPhone`). A `select` entity's own options are machine
values and show with a capital first letter (`High speed`), as does a state that is no option
(`Unavailable`). The bricks are real buttons: Tab moves between them and Enter or Space selects.

## Example

```yaml
type: custom:boberopia-select
entity: input_select.example_mode
options:
  - auto
  - low
  - high
min: 72px
```

## What the head does

- **Picks itself.** An explicit `creature` wins, then the one that fits the entity (Blockle
  when nothing fits).
- **Is happy** while the entity is available, and grey when it is unavailable, unknown or
  missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

# boberopia-select

Segmented selector for `select` and `input_select` entities: one brick per option, the current one butter.

![A boberopia-select: the name Speed, the current option in blue and three option buttons, the chosen one in butter yellow](../images/select.png)

The head of a creature, the name and the current option sit on top; below, the option bricks
wrap onto more rows when they do not fit.

## Options

| Option     | Type            | Default        | Description                                                                           |
| ---------- | --------------- | -------------- | ------------------------------------------------------------------------------------- |
| `entity`   | entity          | —              | Required. A `select` or `input_select` entity. Without it the card shows `No entity`. |
| `name`     | string          | friendly name  | Heading. Defaults to the friendly name, then the entity id.                           |
| `options`  | list of strings | entity options | Options to show, in order. Defaults to the `options` attribute of the entity.         |
| `min`      | string          | `88px`         | Minimum brick width, any CSS length. Bricks wrap when they do not fit.                |
| `creature` | string          | —              | Optional. A creature id whose head the card shows.                                    |

The current state is shown at the right of the heading. Underscores in options are shown as spaces. Options you typed, in `options` or on an `input_select`, otherwise show as written (`iPhone` stays `iPhone`). A `select` entity's own options are machine values and show with a capital first letter (`High speed`), as does a state that is no option (`Unavailable`). While the entity is unavailable every brick is beige and disabled, and the current option shows in coral. The bricks are real buttons: Tab moves between them and Enter or Space selects.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-select
entity: input_select.example_mode
```

```yaml
type: custom:boberopia-select
entity: select.example_scene
name: Scene
options: [day, evening, night]
min: 72px
```

## Tap and hold

The card has no `tap_action` or `hold_action`. Tapping an option calls `select_option` on the entity. Tapping the name opens the more-info dialog.

## Editor fields

`entity`, `name`, `min`. `options` and `creature` are edited in YAML.

## Creature

A head beside the name.

- **Picks itself.** An explicit `creature` wins, then the one that fits the entity (Blockle
  when nothing fits).
- **Is happy** while the entity is available, and grey when it is unavailable, unknown or
  missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

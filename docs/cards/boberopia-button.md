# boberopia-button

Large or small touch brick that turns butter while its entity is `on`.

![A boberopia-button: Glowmoth's head and the name Kitchen on a butter-yellow brick, the light being on](../images/button.png)

The whole card is a brick that squashes when pressed: butter while its entity is on, beige when
it is off, and cream with no entity. The head of the creature that fits the entity sits on the
left. `size: small` stacks the head over the name.

## Options

| Option        | Type               | Default | Description                                                                                  |
| ------------- | ------------------ | ------- | -------------------------------------------------------------------------------------------- |
| `name`        | string             | —       | The name on the brick.                                                                       |
| `icon`        | string             | —       | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge.   |
| `icon_color`  | string             | ink     | Tints the name and the badge ring, never the creature. Terminal colours are mapped.          |
| `entity`      | entity             | —       | Optional. The brick is butter while its state is `on`.                                       |
| `size`        | `large` or `small` | `large` | `large` is a wide single-row brick; `small` stacks the head over the name, in a 3 by 2 cell. |
| `tap_action`  | action             | toggle  | With an `entity` the default is `toggle`; without one, no action.                            |
| `hold_action` | action             | none    | Optional action on a press held for 500 ms.                                                  |
| `creature`    | string             | —       | Optional. A creature id whose head the brick shows.                                          |

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-button
name: Lamp
entity: light.example_lamp
```

```yaml
type: custom:boberopia-button
name: Scene
size: small
icon: mdi:movie
tap_action:
  action: perform-action
  perform_action: scene.turn_on
  target:
    entity_id: scene.example_movie
```

## Tap and hold

With an `entity` and no `tap_action`, a tap toggles the entity. Set `tap_action` to replace that. `hold_action` is optional; with none, every press is a tap. A hold is a press of 500 ms or more.

## Editor fields

`name`, `icon`, `icon_color`, `entity`, `size`, `tap_action`. `hold_action` and `creature` are edited in YAML.

## Creature

A head on the brick: Glowmoth on a light, Plugsy on a switch, Treekachu on a Christmas plug.

- **Picks itself.** An explicit `creature` wins. With an `icon`, the creature that fits it, or
  the icon in a round badge when none does (`mdi:movie` above gets the badge). Without an
  `icon`, the creature that fits the entity (Blockle when nothing fits).
- **Happy while on, asleep while off.** It goes grey when the entity is missing or
  unavailable, and is happy with no entity at all.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

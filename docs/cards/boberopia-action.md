# boberopia-action

Small command button: a cream brick with a creature head and a name, and a required tap action.

![A boberopia-action brick: a round flower badge and the name Open dashboard](../images/action.png)

The whole card is the brick, and it squashes when pressed. The head follows the entity when
there is one: happy while it is on, asleep when it is off, and grey (on a beige brick) when it is
missing or unavailable.

## Options

| Option        | Type   | Default | Description                                                                                |
| ------------- | ------ | ------- | ------------------------------------------------------------------------------------------ |
| `name`        | string | —       | The name on the brick.                                                                     |
| `icon`        | string | —       | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge. |
| `icon_color`  | string | ink     | Tints the name and the badge ring, never the creature. Terminal colours are mapped.        |
| `entity`      | entity | —       | Optional. The entity whose state the head follows; the default target of the actions.      |
| `tap_action`  | action | —       | Required. The card throws `tap_action is required` without it.                             |
| `hold_action` | action | none    | Optional action on a press held for 500 ms.                                                |
| `creature`    | string | —       | Optional. A creature id whose head the brick shows.                                        |

`icon_color` takes any CSS colour. A Bober Terminal colour (`#00ff9c`, `var(--bober-red)` and the
other terminal hexes and variables) is read again in the Boberopia palette; see
[Coming from Bober Terminal](../../README.md#coming-from-bober-terminal).

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-action
name: Reload automations
icon: mdi:reload
tap_action:
  action: perform-action
  perform_action: automation.reload
  confirmation:
    text: Reload every automation?
```

```yaml
type: custom:boberopia-action
name: Lamp
icon: mdi:lamp
icon_color: '#ffb000'
entity: light.example_lamp
tap_action:
  action: toggle
hold_action:
  action: more-info
```

## Tap and hold

There are no default actions: `tap_action` is required and `hold_action` is optional. Both are standard Home Assistant actions, handled by Home Assistant. A tap is a press shorter than 500 ms; a hold fires `hold_action` as soon as 500 ms pass. With no `hold_action` every press is a tap.

## Editor fields

`name`, `icon`, `icon_color`, `entity`, `tap_action`, `hold_action`. `creature` is edited in YAML.

## Creature

A head, not a whole creature: small cards keep a page of many bricks calm.

- **Picks itself.** An explicit `creature` wins. With an `icon`, the creature that fits it
  (Glowmoth for `mdi:lamp`, Rebootle for `mdi:reload`), or the icon in a round badge when none
  does. Without an `icon`, the creature that fits the entity (Blockle when nothing fits). See
  [How creatures pick a card](../../README.md#how-creatures-pick-a-card).
- **Follows the entity:** happy while it is on, asleep when it is off, grey when it is missing
  or unavailable. Without an entity, or with a button entity that was never pressed (`unknown`),
  it is happy: the brick is ready.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

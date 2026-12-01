# Boberopia Action

`custom:boberopia-action`

A small command button. The whole card is a cream brick that squashes when pressed, with the
head of a creature and the name. The head follows the entity when there is one: happy while it
is on, asleep when it is off, and grey (with a beige brick) when it is missing or unavailable.
A tap runs the required `tap_action`.

## Options

| Option        | Type   | Default | Description                                                                                |
| ------------- | ------ | ------- | ------------------------------------------------------------------------------------------ |
| `name`        | string |         | The name on the brick.                                                                     |
| `icon`        | string |         | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge. |
| `icon_color`  | string | ink     | Tints the name and the badge ring, never the creature. Terminal colours are mapped.        |
| `entity`      | entity |         | Optional. The entity whose state the head follows.                                         |
| `tap_action`  | action |         | Required. The action on a tap.                                                             |
| `hold_action` | action |         | The action on a press held for 500 ms.                                                     |
| `creature`    | string |         | Optional. A creature id whose head the brick shows.                                        |

## Example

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

## What the head does

- **Picks itself.** An explicit `creature` wins, then a creature that fits `icon`, then the one
  that fits the entity (Blockle when nothing fits).
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

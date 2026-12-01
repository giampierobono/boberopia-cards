# Boberopia Control

`custom:boberopia-control`

A compact control row. The whole card is a cream brick that squashes when pressed, with the
head of a creature, the name and the state in a pill on the right: butter while on, beige when
off, a sky-blue number with its unit for a sensor, and coral when the entity is unavailable or
missing (the brick then turns beige and the head goes grey). A tap toggles the entity and a hold
opens more-info, unless you set your own actions.

## Options

| Option        | Type   | Default     | Description                                                                                |
| ------------- | ------ | ----------- | ------------------------------------------------------------------------------------------ |
| `entity`      | entity |             | Required. The entity to show and control.                                                  |
| `name`        | string | friendly    | The name on the brick. Defaults to the friendly name, then the entity id.                  |
| `icon`        | string |             | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge. |
| `tap_action`  | action | `toggle`    | The action on a tap.                                                                       |
| `hold_action` | action | `more-info` | The action on a press held for 500 ms.                                                     |
| `creature`    | string |             | Optional. A creature id whose head the brick shows.                                        |

Numbers follow the entity's display precision and your Home Assistant profile (`21,5 °C`).
Word states show underscores as spaces with a capital first letter (`Not home`). A long name or
state is cut with an ellipsis and shown in full on hover.

## Example

```yaml
type: custom:boberopia-control
entity: light.example_lamp
icon: mdi:lamp
```

## What the head does

- **Picks itself.** An explicit `creature` wins, then a creature that fits `icon`, then the one
  that fits the entity (Blockle when nothing fits).
- **Follows the state:** happy while on (or showing a value), asleep when off, grey when
  unavailable, unknown or missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

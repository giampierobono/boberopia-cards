# Boberopia Button

`custom:boberopia-button`

A touch button. The whole card is a brick that squashes when pressed: butter while its entity
is on, beige when it is off, and cream with no entity. The head of the creature that fits the
entity sits on the left, happy while on and asleep while off; it goes grey when the entity is
missing or unavailable. With an entity a tap toggles it. `size: small` stacks the head over the
name.

## Options

| Option        | Type             | Default                | Description                                                                                |
| ------------- | ---------------- | ---------------------- | ------------------------------------------------------------------------------------------ |
| `name`        | string           |                        | The name on the brick.                                                                     |
| `icon`        | string           |                        | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge. |
| `icon_color`  | string           | ink                    | Tints the name and the badge ring, never the creature. Terminal colours are mapped.        |
| `entity`      | entity           |                        | Optional. The brick is butter while it is on.                                              |
| `size`        | `large`, `small` | `large`                | `small` stacks the head over the name, in a 3 by 2 cell.                                   |
| `tap_action`  | action           | toggle, with an entity | The action on a tap.                                                                       |
| `hold_action` | action           |                        | The action on a press held for 500 ms.                                                     |
| `creature`    | string           |                        | Optional. A creature id whose head the brick shows.                                        |

## Example

```yaml
type: custom:boberopia-button
name: Lamp
entity: light.example_lamp
size: small
```

## What the head does

- **Happy while on, asleep while off.** Glowmoth on a light, Plugsy on a switch.
- **Goes grey when offline.**
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

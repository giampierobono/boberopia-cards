# boberopia-control

Compact control brick: a creature head, the name and the current state in a pill, e.g. `On`.

![A boberopia-control: Thermole's head, the name Outside and the temperature in a pill](../images/control.png)

The whole card is a cream brick that squashes when pressed. The pill on the right is butter
while the entity is on, beige when it is off, a sky-blue number with its unit for a sensor, and
coral when the entity is unavailable or missing (the brick then turns beige and the head goes
grey).

## Options

| Option        | Type   | Default                | Description                                                                                |
| ------------- | ------ | ---------------------- | ------------------------------------------------------------------------------------------ |
| `entity`      | entity | —                      | Required. Its state is shown in the pill, with its unit.                                   |
| `name`        | string | friendly name, else id | The name on the brick.                                                                     |
| `icon`        | string | —                      | An icon. A creature that fits it is drawn; otherwise the icon sits in a round brick badge. |
| `tap_action`  | action | `toggle`               | Replaces the default.                                                                      |
| `hold_action` | action | `more-info`            | Replaces the default.                                                                      |
| `creature`    | string | —                      | Optional. A creature id whose head the brick shows.                                        |

Numbers follow the entity's display precision and your Home Assistant profile (`21,5 °C`). Word
states show underscores as spaces with a capital first letter (`Not home`). A long name or state
is cut with an ellipsis and shown in full on hover.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-control
entity: light.example_lamp
icon: mdi:lamp
```

```yaml
type: custom:boberopia-control
entity: fan.example_fan
name: Extractor
tap_action:
  action: more-info
```

## Tap and hold

A tap toggles the entity and a hold opens its more-info dialog, unless `tap_action` or `hold_action` say otherwise. A hold is a press of 500 ms or more. An unavailable entity shows `Unavailable` in a coral pill.

## Editor fields

`entity`, `name`, `icon`, `tap_action`, `hold_action`. `creature` is edited in YAML.

## Creature

A head on the brick, picked for the device: Glowmoth on a lamp, Breezle on a fan, Plugsy on a
switch.

- **Picks itself.** An explicit `creature` wins. With an `icon`, the creature that fits it, or
  the icon in a round badge when none does. Without an `icon`, the creature that fits the entity
  (Blockle when nothing fits). This is the card the strategy uses for lights and switches.
- **Follows the state:** happy while on (or showing a value), asleep when off, grey when
  unavailable, unknown or missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

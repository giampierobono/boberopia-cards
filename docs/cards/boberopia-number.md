# Boberopia Number

`custom:boberopia-number`

A stepper for `number` and `input_number` entities. The head of a creature, the name and the
range sit on top; below, a − brick, the value and a + brick. Each tap on a brick steps the value
once, clamped to the entity's `min` and `max`. A brick is disabled at its bound, and both are
disabled while the entity is unavailable. A tap on the value opens more-info.

## Options

| Option     | Type   | Default       | Description                                                                         |
| ---------- | ------ | ------------- | ----------------------------------------------------------------------------------- |
| `entity`   | entity |               | Required. A `number` or `input_number` entity. Without it the card shows No entity. |
| `name`     | string | friendly name | The heading. Defaults to the friendly name, then the entity id.                     |
| `step`     | number | entity step   | The step of one tap. Defaults to the entity's `step` attribute, then `1`.           |
| `creature` | string |               | Optional. A creature id whose head the card shows.                                  |

The value shows as many decimals as the step has, in your Home Assistant profile's number format
(`20,5 °C`). The range (`16–30`) shows only when both `min` and `max` are numbers. A value that is
not a number shows `--`, with the head grey.

## Example

```yaml
type: custom:boberopia-number
entity: input_number.example_target
name: Target humidity
step: 5
```

## What the head does

- **Picks itself.** An explicit `creature` wins, then the one that fits the entity (Blockle
  when nothing fits).
- **Is happy** while there is a number to step, and grey when the entity is unavailable or
  missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

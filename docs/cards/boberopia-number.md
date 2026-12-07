# boberopia-number

Stepper for `number` and `input_number` entities: a − brick, the value and a + brick, under a creature head and the name.

![A boberopia-number: Peeplet's head, the name Volume with its range, minus and plus buttons around the value 42](../images/number.png)

## Options

| Option     | Type   | Default                 | Description                                                                           |
| ---------- | ------ | ----------------------- | ------------------------------------------------------------------------------------- |
| `entity`   | entity | —                       | Required. A `number` or `input_number` entity. Without it the card shows `No entity`. |
| `name`     | string | friendly name           | Heading. Defaults to the friendly name, then the entity id.                           |
| `step`     | number | entity `step`, else `1` | Amount added or removed by one press.                                                 |
| `creature` | string | —                       | Optional. A creature id whose head the card shows.                                    |

The range `min`–`max` of the entity (`16–30`) is shown next to the name when both are numbers, and the bricks stop at it: a brick is disabled at its bound. The value shows as many decimals as the step has, in your Home Assistant profile's number format (`20,5 °C`). With a non-numeric state the bricks are disabled and the value shows `--`.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-number
entity: input_number.example_target
```

```yaml
type: custom:boberopia-number
entity: input_number.example_target_humidity
name: Target humidity
step: 5
```

## Tap and hold

The card has no `tap_action` or `hold_action`. The − and + bricks call `set_value` on the entity. Tapping the value opens the more-info dialog.

## Editor fields

`entity`, `name`, `step`. `creature` is edited in YAML.

## Creature

A head beside the name: Peeplet, the number creature, on most `number` and `input_number` entities.

- **Picks itself.** An explicit `creature` wins, then the one that fits the entity (Blockle
  when nothing fits).
- **Is happy** while there is a number to step, and grey when the entity is unavailable or
  missing.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

# boberopia-header

Section title on a small brick ledge with a global verdict (an **All good** pill or a **Needs a look** list) and the time. The time shows the date and the time with seconds in your Home Assistant profile's date and time format (`30/11/2026 14:05:09`, or `11/30/2026, 2:05:09 PM`); see [Numbers and dates](../../README.md#numbers-and-dates).

![A boberopia-header: a tagline, the title ./status --all with a leaf, an All good pill and the time over a brick strip](../images/header.png)

On top are the tagline and the `meta` text; then the title: the `prompt` as a small muted
greeting on its own line, then the `command` in large letters; then the verdict on the left and
the uptime and the time on the right. The verdict is a mint **All good** pill, or a coral
**Needs a look** pill followed by the failed checks, the crossed limits and the fault of the
problems entity in bold coral. The ledge turns coral while `health_entity` exists and is not
`on`. The strategy puts one on top of every view, greeting you with its `prompt`.

## Options

| Option            | Type    | Default     | Description                                                                                                                                                                                                                                            |
| ----------------- | ------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `entity`          | entity  | —           | Optional. Re-renders the card on its changes; not shown.                                                                                                                                                                                               |
| `prompt`          | string  | —           | A small muted greeting above the title, shown as typed.                                                                                                                                                                                                |
| `command`         | string  | `Status`    | The title, shown as typed.                                                                                                                                                                                                                             |
| `tagline`         | string  | `Boberopia` | Small text at the top left.                                                                                                                                                                                                                            |
| `meta`            | string  | —           | Text or Home Assistant template at the top right.                                                                                                                                                                                                      |
| `health_entity`   | entity  | none        | Healthy while `on`. Any other state makes the verdict Needs a look and the ledge coral. Without this option the ledge stays normal. A `health_entity` that is set but missing from Home Assistant gives the Needs a look verdict, with a normal ledge. |
| `checks`          | list    | none        | Entity checks; see below.                                                                                                                                                                                                                              |
| `limits`          | list    | none        | Numeric bounds; see below.                                                                                                                                                                                                                             |
| `problems_entity` | entity  | none        | Its state is a fault, shown as `Fault: <State>`, unless it is `none`, `unknown`, `unavailable` or empty.                                                                                                                                               |
| `uptime_entity`   | entity  | none        | Its state is shown before the time.                                                                                                                                                                                                                    |
| `sweep`           | boolean | `true`      | Accepted for compatibility with the terminal set; Boberopia draws no view-wide effect, so it changes nothing.                                                                                                                                          |

`checks` and `limits` must be lists. Issues are listed in this order: checks, limits, problems entity. Messages are shown as you typed them; a fault reads `Fault: Disk full`.

Each item of `checks`:

| Option    | Type            | Default       | Description                                                            |
| --------- | --------------- | ------------- | ---------------------------------------------------------------------- |
| `entity`  | entity          | —             | Required.                                                              |
| `message` | string          | the entity id | Text listed when the check fails.                                      |
| `ok`      | string          | `on`          | The state that passes; any other state fails.                          |
| `bad`     | list of strings | none          | If set, the check fails only in one of these states (`ok` is ignored). |

Each item of `limits`:

| Option       | Type   | Default       | Description                                                      |
| ------------ | ------ | ------------- | ---------------------------------------------------------------- |
| `entity`     | entity | —             | Required. Its state is read as a number.                         |
| `min`        | number | none          | Fails at or below this value.                                    |
| `max`        | number | none          | Fails at or above this value.                                    |
| `min_entity` | entity | none          | Takes the lower bound from this entity's state instead of `min`. |
| `max_entity` | entity | none          | Takes the upper bound from this entity's state instead of `max`. |
| `offset`     | number | `0`           | Added to a bound that comes from `min_entity` or `max_entity`.   |
| `message`    | string | the entity id | Text listed when the limit is crossed.                           |

The card takes no `creature` option: no creature lives on a header.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-header
health_entity: binary_sensor.example_healthy
uptime_entity: sensor.example_uptime
```

```yaml
type: custom:boberopia-header
prompt: home
command: Servers
tagline: Example house
meta: "{{ states('sensor.example_weather_summary') }}"
health_entity: binary_sensor.example_healthy
checks:
  - entity: binary_sensor.example_internet
    message: Internet down
  - entity: binary_sensor.example_door
    message: Door open
    ok: 'off'
limits:
  - entity: sensor.example_cpu_temperature
    max: 75
    message: CPU too hot
problems_entity: sensor.example_problems
uptime_entity: sensor.example_uptime
```

## Tap and hold

The card has no `tap_action` or `hold_action`.

## Editor fields

`prompt`, `command`, `tagline`, `meta`, `health_entity`, `problems_entity`, `uptime_entity`, `sweep`. `entity`, `checks` and `limits` are edited in YAML.

## Creature

None, on purpose. A header sits on top of every view, so it carries one static leaf instead of
a creature, and keeps a page of many cards calm. The leaf and the ledge never move; only the
time text changes, once a second.

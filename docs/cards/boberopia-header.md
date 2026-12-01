# Boberopia Header

`custom:boberopia-header`

A section title on a small brick ledge, with one static leaf beside it. On top are the tagline
and the `meta` text; then the title (the `prompt` muted, then the `command`); then the verdict
on the left and the uptime and the time (with seconds, in your profile's format) on the right.
The verdict is a mint **All good** pill, or a coral **Needs a look** pill followed by the
failed checks, the crossed limits and the fault of the problems entity in bold coral. The
ledge turns coral while `health_entity` exists and is not `on`.

No creature lives on a header: it keeps a page of many cards calm.

## Options

| Option            | Type    | Default     | Description                                                                                          |
| ----------------- | ------- | ----------- | ---------------------------------------------------------------------------------------------------- |
| `entity`          | entity  |             | Watched for updates; not shown.                                                                      |
| `prompt`          | string  |             | Muted text before the title, shown as typed.                                                         |
| `command`         | string  | `Status`    | The title, shown as typed.                                                                           |
| `tagline`         | string  | `Boberopia` | Small text at the top left.                                                                          |
| `meta`            | string  |             | Small text at the top right: plain text or a template (`{{ ... }}`).                                 |
| `health_entity`   | entity  |             | Healthy while `on`. Anything else fails the verdict and turns the ledge coral (missing: only fails). |
| `checks`          | list    |             | Entities that must be in a state; see below.                                                         |
| `limits`          | list    |             | Numeric bounds; see below.                                                                           |
| `problems_entity` | entity  |             | Its state is a fault unless it is `none`, `unknown`, `unavailable` or empty.                         |
| `uptime_entity`   | entity  |             | Its state shows before the time.                                                                     |
| `sweep`           | boolean | `true`      | Accepted for compatibility with the terminal set; Boberopia draws no view-wide effect.               |

Each item of `checks`: `entity` (required), `message` (shown when it fails; the entity id
otherwise), and either `ok` (the good state, `on` by default) or `bad` (a list of failing
states).

Each item of `limits`: `entity` (required), `min` or `max` (fixed bounds), `min_entity` or
`max_entity` (bounds read from another entity, plus `offset`), and `message`. A limit fails at
or below `min`, or at or above `max`.

Messages are shown as you typed them; a fault reads `Fault: Disk full`.

## Example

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
limits:
  - entity: sensor.example_cpu_temperature
    max: 75
    message: CPU too hot
problems_entity: sensor.example_problems
uptime_entity: sensor.example_uptime
```

## Motion

None. The leaf and the ledge never move; only the time text changes, once a second.

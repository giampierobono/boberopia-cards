# boberopia-restart-button

Container restart brick with Rebootle's head and a live line of state, cpu, memory and uptime.

![A boberopia-restart-button: Rebootle's head, the container name Web and its state Running / healthy with cpu and memory](../images/restart-button.png)

The card never restarts anything itself: a tap runs your `tap_action`. While the container
restarts or is unhealthy the brick turns peach and the state is coral.

## Options

| Option              | Type   | Default                            | Description                                                                                                           |
| ------------------- | ------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `name`              | string | —                                  | The name on the brick.                                                                                                |
| `icon`              | string | —                                  | Accepted for terminal configs. Rebootle owns this card type, so the head stays Rebootle; use `creature` to change it. |
| `container_name`    | string | `tap_action.data.name`             | Container to show.                                                                                                    |
| `containers_entity` | entity | —                                  | Required. Sensor with a `containers` attribute: `[{name, state, health, status}]`.                                    |
| `stats_entity`      | entity | —                                  | Required. Sensor with a `containers` attribute: `[{name, cpu_percent, memory_usage_mib}]`.                            |
| `icon_color`        | string | ink                                | Tints the name and the badge ring, never the creature. Terminal colours are mapped.                                   |
| `border_color`      | string | outline                            | The brick's outline colour. Terminal colours are mapped.                                                              |
| `tap_action`        | action | none                               | The restart action; see below. With none, a tap does nothing.                                                         |
| `hold_action`       | action | more-info of the containers sensor | Optional action on a press held for 500 ms.                                                                           |
| `creature`          | string | —                                  | Optional. A creature id whose head the brick shows in place of Rebootle.                                              |

The state line shows the container's state (leaf green when running, coral when restarting or unhealthy, muted otherwise), then cpu, memory and uptime (numbers in the profile's number format). A container that is not found shows `Unknown` and `--`. `border_color: '#ff3b5c'` is the terminal red, drawn in Boberopia coral. The list shapes are in [data-formats.md](../data-formats.md#boberopia-restart-button).

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-restart-button
name: Web
container_name: web
containers_entity: sensor.example_docker_containers
stats_entity: sensor.example_docker_stats
tap_action:
  action: perform-action
  perform_action: rest_command.example_restart
  data:
    name: web
  confirmation:
    text: Restart web?
```

```yaml
type: custom:boberopia-restart-button
name: Database
creature: rackoon
border_color: '#ff3b5c'
containers_entity: sensor.example_docker_containers
stats_entity: sensor.example_docker_stats
tap_action:
  action: perform-action
  perform_action: rest_command.example_restart
  data:
    name: db
  confirmation:
    text: Restart the database?
```

## Tap and hold

The card never calls a service by itself: there is no default `tap_action`. Set it to `perform-action` and add a `confirmation` so Home Assistant asks first. `container_name` can be left out when `tap_action.data.name` holds the container. A hold opens the more-info dialog of `containers_entity`.

## Editor fields

`name`, `icon`, `container_name`, `containers_entity`, `stats_entity`, `icon_color`, `border_color`, `tap_action`, `hold_action`. `creature` is edited in YAML.

## Creature

**Rebootle, #014**, the do-it-again beetle, as a head on the brick. With `creature: rackoon`
as above, Rackoon takes its place.

- **Happy while the container runs**, asleep when it is stopped.
- **Worried while it restarts or is unhealthy**, on a peach brick.
- **Goes grey when offline.** A missing or unavailable containers sensor, or a container it does
  not list, greys the head and the brick.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

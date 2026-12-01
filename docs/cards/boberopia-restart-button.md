# Boberopia Restart Button

`custom:boberopia-restart-button`

A container restart button: a brick with Rebootle's head, the name and a live line with the
container's state, cpu, memory and uptime. The card never restarts anything itself. A tap runs
your `tap_action` (add a `confirmation` so Home Assistant asks first), and a hold opens the
containers sensor. While the container restarts or is unhealthy the brick turns peach, the state
is coral and Rebootle is worried.

## Options

| Option              | Type   | Default                     | Description                                                                                         |
| ------------------- | ------ | --------------------------- | --------------------------------------------------------------------------------------------------- |
| `name`              | string |                             | The name on the brick.                                                                              |
| `icon`              | string |                             | An icon. A creature that fits it is drawn in place of Rebootle; otherwise the icon sits in a badge. |
| `container_name`    | string | `tap_action.data.name`      | The container to show.                                                                              |
| `containers_entity` | entity |                             | Required. A sensor with a `containers` attribute: `[{name, state, health, status}]`.                |
| `stats_entity`      | entity |                             | Required. A sensor with a `containers` attribute: `[{name, cpu_percent, memory_usage_mib}]`.        |
| `icon_color`        | string | ink                         | Tints the name and the badge ring, never the creature. Terminal colours are mapped.                 |
| `border_color`      | string | outline                     | The brick's outline colour. Terminal colours are mapped.                                            |
| `tap_action`        | action |                             | The restart, e.g. a `perform-action` with a `confirmation`. With none, a tap does nothing.          |
| `hold_action`       | action | more-info of the containers | The action on a press held for 500 ms.                                                              |
| `creature`          | string |                             | Optional. A creature id whose head the brick shows in place of Rebootle.                            |

## Example

```yaml
type: custom:boberopia-restart-button
name: Web
containers_entity: sensor.example_containers
stats_entity: sensor.example_container_stats
tap_action:
  action: perform-action
  perform_action: rest_command.example_restart
  data:
    name: web
  confirmation:
    text: Restart web?
```

## What the head does

- **Happy while the container runs**, asleep when it is stopped.
- **Worried while it restarts or is unhealthy**, on a peach brick.
- **Goes grey when offline.** A missing or unavailable containers sensor, or a container it does
  not list, greys the head and the brick.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

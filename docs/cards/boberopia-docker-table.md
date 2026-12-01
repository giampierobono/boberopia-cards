# Boberopia Docker Table

`custom:boberopia-docker-table`

A Docker process table read from the `containers` attribute of two sensors, joined by container
name: faults first (restarting or unhealthy), then running, then by CPU. Each row has a Rackoon
head, the name (with a coral `▲` on a fault), the state, the health, a CPU bar that is full at
25%, the memory in MiB and Docker's status line. A row at fault sits on peach. The title row sums
up the containers, how many are up, the faults, the CPU and the memory. On a narrow card (under
600px) the column names hide and the numbers fold into one muted line under the name. Rows are
passive.

## Options

| Option              | Type   | Default      | Description                                                                            |
| ------------------- | ------ | ------------ | -------------------------------------------------------------------------------------- |
| `containers_entity` | entity |              | Required. A sensor whose `containers` list has `name`, `state`, `health` and `status`. |
| `stats_entity`      | entity |              | A sensor whose `containers` list has `name`, `cpu_percent` and `memory_usage_mib`.     |
| `title`             | string | `Containers` | The title; an empty title shows the default.                                           |
| `creature`          | string |              | Optional. A creature id to live on the card and head every row.                        |

Without `stats_entity`, CPU and memory are 0. States and health read in sentence case
(`Running`, `Healthy`). Numbers follow your Home Assistant profile's number format. Without any
container the card says `No container data`.

## Example

```yaml
type: custom:boberopia-docker-table
containers_entity: sensor.example_docker_containers
stats_entity: sensor.example_docker_container_stats
```

## What the creatures do

- **Rackoon lives on the card.** It is happy while nothing is at fault and worried when a
  container restarts or is unhealthy. It stays parked on the right and does not walk.
- **Goes grey when offline.** With the containers sensor missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown, or no container listed, it stays
  grey and quiet.
- **Each row has a head.** Happy while the container runs, worried when it is stopped or at
  fault. Heads pop once when their mood changes, and never move otherwise.
- **Can be swapped.** `creature` picks another creature by id, for the resident and the heads.

With reduced motion turned on in the system, the creature stays still.

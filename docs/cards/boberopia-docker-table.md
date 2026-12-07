# boberopia-docker-table

Docker process table: containers in rows with a Rackoon head each, state, health, CPU and memory, faults first, then by CPU.

![A boberopia-docker-table: Rackoon on top, a summary line, and one row per container with its head, cpu, memory and state; faulty rows in peach](../images/docker-table.png)

Advanced card: the attribute shapes are in [data formats](../data-formats.md#boberopia-docker-table).

Each row has a head, the name (with a coral `▲` on a fault), the state, the health, a CPU bar
that is full at 25%, the memory in MiB and Docker's status line. A row at fault sits on peach.
The title row sums up the containers, how many are up, the faults, the CPU and the memory.

## Options

| Option              | Type   | Default      | Description                                                                        |
| ------------------- | ------ | ------------ | ---------------------------------------------------------------------------------- |
| `containers_entity` | entity | —            | Required. Sensor with a `containers` attribute list (name, state, health, status). |
| `stats_entity`      | entity | none         | Sensor with a `containers` attribute list (name, cpu, memory), joined by `name`.   |
| `title`             | string | `Containers` | Title line; an empty title shows the default.                                      |
| `creature`          | string | —            | Optional. A creature id to live on the card and head every row.                    |

A container is a fault when it is `restarting`, unhealthy, or its status text contains `unhealthy`. Without `stats_entity`, CPU and memory are 0. States and health read in sentence case (`Running`, `Healthy`), and numbers follow your Home Assistant profile's number format. Without data the card shows `No container data`. On a narrow card (under 600px) the column names hide and the numbers fold into one muted line under the name.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-docker-table
containers_entity: sensor.example_docker_containers
```

```yaml
type: custom:boberopia-docker-table
title: Docker
containers_entity: sensor.example_docker_containers
stats_entity: sensor.example_docker_stats
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and rows are not tappable.

## Editor fields

`title`, `containers_entity`, `stats_entity`. `creature` is edited in YAML.

## Creature

**Rackoon, #011**, lives on the card, and its head starts every row.

- **Watches the rack.** Rackoon is happy while nothing is at fault and worried when a
  container restarts or is unhealthy. It stays parked on the right and does not walk.
- **Goes grey when offline.** With the containers sensor missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown, or no container listed, it stays
  grey and quiet.
- **Each row has a head.** Happy while the container runs, worried when it is stopped or at
  fault. Heads pop once when their mood changes, and never move otherwise.
- **Can be swapped.** `creature` picks another creature by id, for the resident and the heads.

With reduced motion turned on in the system, the creature stays still.

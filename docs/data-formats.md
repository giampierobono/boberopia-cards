# Data formats of the advanced cards

The advanced cards read their data from entity attributes. Every list is
defensive: a missing attribute, a non-list, a `null` item, or an item without
its key shows the card's empty-state line and never throws. Any integration or
template sensor that produces these shapes works.

The shapes are the same as the Bober Terminal cards', so a sensor that feeds a
`bober-terminal-*` card feeds its `boberopia-*` twin unchanged.

Numbers (cpu, memory, bytes) are written in the Home Assistant user profile's
number format, so `1234.5` reads `1.234,5` with an Italian profile; dates use its
date and time format. See [Numbers and dates](../README.md#numbers-and-dates).

Advanced cards have no default entity. A missing required option makes the
card show a readable error that names it.

## boberopia-docker-table

| Option              | Type   | Notes                                                  |
| ------------------- | ------ | ------------------------------------------------------ |
| `containers_entity` | entity | Required. Sensor with a `containers` attribute.        |
| `stats_entity`      | entity | Optional. Sensor with a `containers` attribute.        |
| `title`             | string | Default `Containers`.                                  |
| `creature`          | string | Optional. Replaces Rackoon, on the card and every row. |

`containers` attribute of `containers_entity`:

| Field    | Type   | Notes                                                                  |
| -------- | ------ | ---------------------------------------------------------------------- |
| `name`   | string | Required; items without it are dropped.                                |
| `state`  | string | `running`, `restarting`, `exited`, ...                                 |
| `health` | string | `healthy`, `unhealthy`, `none`, ...                                    |
| `status` | string | Free text, e.g. `Up 3 days`. A text containing `unhealthy` is a fault. |

`containers` attribute of `stats_entity`, joined by `name`:

| Field              | Type   | Notes                                            |
| ------------------ | ------ | ------------------------------------------------ |
| `name`             | string | Required.                                        |
| `cpu_percent`      | number | Non-numeric counts as 0. The bar is full at 25%. |
| `memory_usage_mib` | number | Non-numeric counts as 0.                         |

```json
{
  "containers": [
    { "name": "web", "state": "running", "health": "healthy", "status": "Up 3 days" },
    {
      "name": "db",
      "state": "restarting",
      "health": "none",
      "status": "Restarting (1) 5 seconds ago"
    }
  ]
}
```

```json
{
  "containers": [
    { "name": "web", "cpu_percent": 1.2, "memory_usage_mib": 84.5 },
    { "name": "db", "cpu_percent": 0.0, "memory_usage_mib": 0 }
  ]
}
```

```yaml
type: custom:boberopia-docker-table
title: Containers
containers_entity: sensor.docker_containers
stats_entity: sensor.docker_container_stats
```

Faults (restarting or unhealthy) sort first, then running, then by CPU. Cpu (one decimal),
memory in MiB and the totals follow the profile's number format (`3,4%`, `1.234M`).
Empty state: `No container data`.

## boberopia-wg-peers

| Option     | Type   | Notes                                            |
| ---------- | ------ | ------------------------------------------------ |
| `entity`   | entity | Required. Sensor with an `interfaces` attribute. |
| `title`    | string | Default `WireGuard peers`.                       |
| `creature` | string | Optional. Replaces Wiffle on every row.          |

`interfaces` is a list of interfaces, each with a `peers` list:

| Peer field                     | Type    | Notes                                                        |
| ------------------------------ | ------- | ------------------------------------------------------------ |
| `name`                         | string  | A leading `peer_` is removed.                                |
| `connected`                    | boolean | A `Live` or `Idle` pill; the row's head is happy or asleep.  |
| `allowed_ips`                  | string  | Shown as the VPN IP.                                         |
| `endpoint`                     | string  | `(none)` or missing shows a dash.                            |
| `latest_handshake_age_seconds` | number  | Shown as `Ns`, `Nm`, `Nh`, `Nd`; not a number shows `Never`. |
| `transfer_rx`, `transfer_tx`   | number  | Bytes, shown as `B K M G T`.                                 |

```json
{
  "interfaces": [
    {
      "name": "wg0",
      "peers": [
        {
          "name": "peer_phone",
          "connected": true,
          "allowed_ips": "198.51.100.2/32",
          "endpoint": "203.0.113.7:51820",
          "latest_handshake_age_seconds": 42,
          "transfer_rx": 1048576,
          "transfer_tx": 524288
        }
      ]
    }
  ]
}
```

```yaml
type: custom:boberopia-wg-peers
entity: sensor.wireguard_peers
```

Empty state: `WireGuard peers unavailable`.

## boberopia-lan-devices

| Option     | Type   | Notes                                        |
| ---------- | ------ | -------------------------------------------- |
| `entity`   | entity | Required. Sensor with a `devices` attribute. |
| `title`    | string | Default `Devices at home`.                   |
| `creature` | string | A creature id for every row.                 |

`devices` is a list, shown in its own order:

| Device field    | Type    | Notes                                 |
| --------------- | ------- | ------------------------------------- |
| `name`          | string  | Empty or missing: shown as `Unnamed`. |
| `ip`            | string  | The last known address.               |
| `mac`           | string  | Shown in the tooltip of the name.     |
| `kind`          | string  | Free text: `phone`, `tv`, `iot`.      |
| `vendor`        | string  | The maker of the network card.        |
| `online`        | boolean | `Online` or `Offline`.                |
| `last_seen_age` | number  | Seconds since the last answer.        |

While the sensor is `unknown` or `unavailable` the title line says `Scan stopped`.

```yaml
devices:
  - name: Living room TV
    ip: 192.0.2.10
    mac: '02:00:00:00:00:01'
    kind: tv
    vendor: Example Inc.
    online: true
    last_seen_age: 42
```

```yaml
type: custom:boberopia-lan-devices
entity: sensor.lan_devices
```

Empty state: `No devices found`.

## boberopia-event-log

| Option     | Type     | Notes                                                                   |
| ---------- | -------- | ----------------------------------------------------------------------- |
| `entity`   | entity   | Required. Sensor with an `events` attribute.                            |
| `title`    | string   | Default `Event log`.                                                    |
| `rows`     | number   | Maximum rows, default 25 (1 to 200).                                    |
| `quiet`    | string[] | YAML only. Entity id prefixes whose `off` is normal (beige, not coral). |
| `creature` | string   | Optional. Replaces Quillow.                                             |

`events` is a list, newest first:

| Field  | Type             | Notes                                                                                                 |
| ------ | ---------------- | ----------------------------------------------------------------------------------------------------- |
| `t`    | string           | ISO 8601 time. Items without a parseable `t` are dropped.                                             |
| `id`   | string           | Entity id; used for `quiet` matching.                                                                 |
| `name` | string           | Label, shown as written; falls back to `id`, then `?`.                                                |
| `from` | string or number | Previous state; empty shows a dash. A number is shown in the profile's number format.                 |
| `to`   | string or number | New state. `on none home running ok` are leaf green, `off` coral (beige when quiet), the rest butter. |

```json
{
  "events": [
    {
      "t": "2026-11-30T09:15:02+01:00",
      "id": "binary_sensor.example_door",
      "name": "Front door",
      "from": "off",
      "to": "on"
    },
    {
      "t": "2026-11-29T22:40:11+01:00",
      "id": "binary_sensor.example_internet",
      "name": "Internet",
      "from": "on",
      "to": "off"
    }
  ]
}
```

```yaml
type: custom:boberopia-event-log
entity: sensor.event_log
rows: 25
quiet:
  - binary_sensor.example_door
```

Empty state: `Waiting for the first state change`. A ready-made trigger-based
template sensor that produces this attribute is in
[`examples/event-log-package.yaml`](../examples/event-log-package.yaml).

## boberopia-restart-button

| Option                       | Type   | Notes                                               |
| ---------------------------- | ------ | --------------------------------------------------- |
| `containers_entity`          | entity | Required. Same sensor as the docker table.          |
| `stats_entity`               | entity | Required. Same stats sensor as the docker table.    |
| `container_name`             | string | Defaults to `tap_action.data.name`.                 |
| `name`, `icon`               | string | Label and icon.                                     |
| `icon_color`, `border_color` | string | CSS colours; terminal colours are mapped.           |
| `tap_action`                 | action | Your own service call; nothing happens without one. |
| `hold_action`                | action | Default: more-info of `containers_entity`.          |
| `creature`                   | string | Optional. Replaces Rebootle's head.                 |

The details line reads the container's `state`, `health`, `status`
(`containers_entity`) and `cpu_percent`, `memory_usage_mib` (`stats_entity`),
in the shapes above. A container that is not listed shows `Unknown`; a null or
non-numeric `cpu_percent` or `memory_usage_mib` shows `--`.

The card always has a pointer cursor: the default `hold_action` (more-info) is
active even without a `tap_action`.

The card has no built-in service. The `tap_action` is fired as a standard
action, so Home Assistant itself asks for the `confirmation` and runs it:

```yaml
type: custom:boberopia-restart-button
name: Web
container_name: web
containers_entity: sensor.docker_containers
stats_entity: sensor.docker_container_stats
tap_action:
  action: perform-action
  perform_action: rest_command.docker_restart
  data:
    name: web
  confirmation:
    text: Restart web?
```

`rest_command.docker_restart` is whatever service restarts a container in your
setup; the card does not provide it.

## boberopia-panel

Free-form panel. `title` accepts a template and is rendered as plain text
(no markup). `source` (top right) and `body` accept plain
text or a Home Assistant template (`{{ ... }}`), rendered live. Their output
goes through a whitelist renderer:

- Tags: `span`, `b`, `i`, `div`, `br`, `small`. Anything else keeps only its
  text; `script`, `style`, `template` and `noscript` are dropped with their text.
- Attribute: only `class`, filtered to the vocabulary below. Everything else
  (`style`, `href`, `on*`) is dropped.
- Text is always text.

| Class                           | Effect                                               |
| ------------------------------- | ---------------------------------------------------- |
| `g` `c` `a` `r` `d` `w`         | leaf green, sky blue, warm orange, coral, muted, ink |
| `alarm` `blink`                 | a gentle fade; solid with reduced motion             |
| `ell`                           | ellipsis on overflow                                 |
| `t-xs` `t-s` `t-m` `t-l` `t-xl` | font size 0.8, 0.9, 1.15, 1.5, 2.2 em                |
| `t-row`                         | flex row with wrapping and a 1.2em gap               |
| `t-line`                        | block line                                           |
| `t-gap`                         | 6px space above the element                          |
| `t-track`                       | wide letter spacing, for small labels                |

`icon`, `icon_color` and `icon_anim` (`spin`, `float`, `pulse`) also accept plain text or a
template. The icon sits on the right, facing the body, or the title row when there is no body.

`entity` picks the creature that lives on the panel; see
[the panel page](cards/boberopia-panel.md#creature).

`size` sets the base font: `s` 12px, `m` 14px (default), `l` 18px.
At least one of `title`, `source`, `body` is required.

```yaml
type: custom:boberopia-panel
title: Status
size: l
source: "{{ states('sensor.example_dock_status') }}"
body: >-
  <div class="t-row"><span class="t-xl g">{{ states('sensor.example_temp') }}</span>
  <span class="d">temperature</span></div>
tap_action:
  action: navigate
  navigation_path: /lovelace/home
```

## boberopia-clock

| Option                      | Type   | Notes                                                                                                                    |
| --------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------ |
| `time_format`               | string | Default `HH:mm`.                                                                                                         |
| `date_format`               | string | Default `ddd D MMMM`.                                                                                                    |
| `body`                      | string | Text or template, through the markup whitelist, below the date.                                                          |
| `night_entity`              | entity | `input_boolean` or `binary_sensor`; while `on`, a dark full-screen overlay shows only the time. A tap hides it for 60 s. |
| `entity`                    | entity | Optional; Tockle's head follows it, and it is the target of `tap_action` and `hold_action`.                              |
| `tap_action`, `hold_action` | action | Optional; standard actions on the clock.                                                                                 |
| `creature`                  | string | Optional. Replaces Tockle's head.                                                                                        |

Format tokens: `YYYY MMMM MMM MM M dddd ddd DD D HH H hh h mm A`, and
`[literal]` for fixed text. Names are English. Bare letters in a custom format
are tokens (`D`, `M`, `H`, `A`, `h`, ...), so `Day D` renders `14ay 14`: wrap
other letters in `[...]`, as in `[Day] D`.

```yaml
type: custom:boberopia-clock
time_format: HH:mm
date_format: ddd D MMMM
night_entity: input_boolean.example_night
body: "{{ states('sensor.example_outdoor_temp') }} °C outside"
```

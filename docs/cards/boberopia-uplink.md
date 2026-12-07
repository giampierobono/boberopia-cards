# boberopia-uplink

Routes between two nodes on a wire with little packets running along it; the wire breaks when the route is down.

![A boberopia-uplink: Wiffle on top, a Home box and an Internet box joined by a green WAN wire, and All links up](../images/uplink.png)

Numeric states and attributes follow the Home Assistant profile's number format; see [Numbers and dates](../../README.md#numbers-and-dates).

A route whose `ok_entity` is `on` has a wire in its colour; any other state breaks the wire in
coral, shows `Link broken` in place of the label and turns the far node coral on a peach brick.

## Options

| Option     | Type   | Default  | Description                                                           |
| ---------- | ------ | -------- | --------------------------------------------------------------------- |
| `title`    | string | `Uplink` | Title line. The right side reads `All links up` or how many are down. |
| `note`     | string | none     | Muted text under the routes, cut with an ellipsis when long.          |
| `routes`   | list   | none     | List of routes; see below.                                            |
| `creature` | string | —        | Optional. A creature id to live on the card in place of Wiffle.       |

Each item of `routes`:

| Option      | Type         | Default | Description                                                     |
| ----------- | ------------ | ------- | --------------------------------------------------------------- |
| `ok_entity` | entity       | —       | Required. The route is up while its state is `on`.              |
| `label`     | string       | none    | Text on the wire while the route is up.                         |
| `color`     | string       | leaf    | Wire colour, any CSS colour; terminal colours are mapped.       |
| `cls`       | colour class | `g`     | Colour class of the node value, one of `g` `c` `a` `r` `d` `w`. |
| `from`      | node         | —       | Left node (top on a narrow card); see below.                    |
| `to`        | node         | —       | Right node (bottom on a narrow card); see below.                |

Each node (`from`, `to`):

| Option           | Type            | Default | Description                                                                           |
| ---------------- | --------------- | ------- | ------------------------------------------------------------------------------------- |
| `title`          | string          | —       | Small muted heading, shown as typed.                                                  |
| `text`           | string          | —       | Main text. Without it the state of `entity` (or its `attribute`) is shown, else `--`. |
| `entity`         | entity          | —       | Source of the main text and of `sub_attributes`.                                      |
| `attribute`      | string          | state   | Attribute of `entity` shown as the main text.                                         |
| `sub`            | string          | —       | Line under the main text.                                                             |
| `sub_entity`     | entity          | —       | Its state is added to the sub line.                                                   |
| `sub_attributes` | list of strings | —       | Attributes of `entity` added to the sub line; empty ones are skipped.                 |

On a narrow card (under 460px) each route stands upright with the wire running down between its nodes. A long value or sub line is cut with an ellipsis and shown in full on hover. With `prefers-reduced-motion` the packets stop.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-uplink
routes:
  - ok_entity: binary_sensor.example_internet
    label: Clearnet
    from:
      title: Node
      text: home
    to:
      title: WAN
      entity: sensor.example_wan_ip
```

```yaml
type: custom:boberopia-uplink
title: Tunnel
note: Routed via the exit node
routes:
  - ok_entity: binary_sensor.example_vpn
    label: Tunnel
    color: '#00e5ff'
    cls: c
    from:
      title: Home
      text: router
      sub: lan
    to:
      title: Exit
      entity: sensor.example_vpn_exit
      attribute: country
      sub_entity: sensor.example_vpn_latency
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and is not tappable.

## Editor fields

`title`, `note`. `routes` and `creature` are edited in YAML.

## Creature

**Wiffle, #012**, lives on the card and listens to the links.

- **Happy while every link is up**, and worried when one drops, saying
  `<name>: I lost the connection` (the route's `label`, else its entity's name). It stays
  parked on the right and does not walk.
- **Goes grey when offline.** With every route's entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the creature and the packets stay still.

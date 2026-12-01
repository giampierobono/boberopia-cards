# Boberopia Uplink

`custom:boberopia-uplink`

Network routes, each between two nodes on a wire. A route whose `ok_entity` is `on` has a wire in
its colour with little packets running along it; any other state breaks the wire in coral, shows
`Link broken` in place of the label and turns the far node coral on a peach brick. The title row
says `All links up` or how many links are down. On a narrow card (under 460px) each route stands
upright with the wire running down between its nodes. The card is passive.

## Options

| Option     | Type   | Default  | Description                                                     |
| ---------- | ------ | -------- | --------------------------------------------------------------- |
| `title`    | string | `Uplink` | The title.                                                      |
| `note`     | string |          | A muted line under the routes, cut with an ellipsis when long.  |
| `routes`   | list   |          | The routes; see below. Edited in YAML.                          |
| `creature` | string |          | Optional. A creature id to live on the card in place of Wiffle. |

Each item of `routes`:

| Option      | Type          | Default | Description                                                  |
| ----------- | ------------- | ------- | ------------------------------------------------------------ |
| `ok_entity` | entity        |         | Required. The route is up while this entity is `on`.         |
| `label`     | string        |         | The text over the wire while the route is up.                |
| `color`     | string        | leaf    | The wire colour; terminal colours are mapped.                |
| `cls`       | `g c a r d w` | `g`     | The node value colour: leaf, sky, warm, coral, muted or ink. |
| `from`      | node          |         | The left (or top) node; see below.                           |
| `to`        | node          |         | The right (or bottom) node; see below.                       |

Each node:

| Option           | Type            | Description                                                        |
| ---------------- | --------------- | ------------------------------------------------------------------ |
| `title`          | string          | A small muted caption, shown as typed.                             |
| `text`           | string          | Static text; it wins over `attribute` and the state.               |
| `entity`         | entity          | The entity whose state (or `attribute`) is the value.              |
| `attribute`      | string          | An attribute of `entity` to show in place of its state.            |
| `sub`            | string          | Muted text under the value.                                        |
| `sub_entity`     | entity          | An entity whose state joins the sub line.                          |
| `sub_attributes` | list of strings | Attributes of `entity` that join the sub line; empty ones skipped. |

A node with no value shows `--`. Numbers follow your Home Assistant profile's number format. A
long value or sub line is cut with an ellipsis and shown in full on hover. A config written for
the terminal set keeps its colours, in the Boberopia hues.

## Example

```yaml
type: custom:boberopia-uplink
title: Uplink
note: Routed via the tunnel
routes:
  - ok_entity: binary_sensor.example_internet
    label: Clearnet
    color: '#00e5ff'
    cls: c
    from:
      title: Node
      text: home
      sub: lan
    to:
      title: WAN
      entity: sensor.example_public_ip
      sub_attributes: [org, city]
```

## What the creature does

- **Listens to the links.** Wiffle is happy while every link is up, and worried when one drops,
  saying `<name>: I lost the connection` (the route's `label`, else its entity's name). It stays
  parked on the right and does not walk.
- **Goes grey when offline.** With every route's entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the creature and the packets stay still.

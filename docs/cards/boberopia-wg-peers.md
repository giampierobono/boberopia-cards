# boberopia-wg-peers

WireGuard peer table: a Wiffle head per peer, link, address, endpoint, handshake and traffic.

![A boberopia-wg-peers: two peers with their heads, addresses, handshake age and traffic, one Live and one Idle](../images/wg-peers.png)

## Options

| Option     | Type   | Default           | Description                                                                               |
| ---------- | ------ | ----------------- | ----------------------------------------------------------------------------------------- |
| `entity`   | entity | —                 | Required. Sensor with an `interfaces` attribute: a list of interfaces, each with `peers`. |
| `title`    | string | `WireGuard peers` | Title line; an empty title shows the default.                                             |
| `creature` | string | —                 | Optional. A creature id whose head every row shows.                                       |

The title line counts the live and known peers. Each row shows the peer name (without the exporter's `peer_` prefix), a `Live` or `Idle` pill, its allowed IPs, the endpoint, the age of the last handshake (`Never` when there was none) and the received and sent bytes. Anything missing or odd shows `—` or `0B`, never an error. On a narrow card (under 600px) the column names hide and the details fold into one muted line under the name. With no peers the card shows `WireGuard peers unavailable`. Received and sent bytes (`1,5K`) follow the profile's number format. The attribute shape is in [data-formats.md](../data-formats.md#boberopia-wg-peers).

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-wg-peers
entity: sensor.example_wireguard
```

```yaml
type: custom:boberopia-wg-peers
entity: sensor.example_wireguard
title: VPN peers
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and rows are not tappable.

## Editor fields

`title`, `entity`. `creature` is edited in YAML.

## Creature

**Wiffle, #012**, as a head at the start of every row.

- **Pick themselves** for the card (Wiffle owns it), or `creature` for every row.
- **Happy while the peer is live**, asleep while it is idle; grey when the sensor is missing.
- **Pop once when their mood changes**, and never move otherwise. With reduced motion turned
  on in the system, they do not pop.

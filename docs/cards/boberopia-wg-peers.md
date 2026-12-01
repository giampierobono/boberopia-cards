# Boberopia WireGuard Peers

`custom:boberopia-wg-peers`

A WireGuard peer table read from the `interfaces` attribute of a sensor: one row per peer with a
Wiffle head, the name (without the exporter's `peer_` prefix), a `Live` or `Idle` pill, the VPN
IP, the endpoint, the age of the last handshake (`Never` when there was none) and the traffic
received and sent. The title row counts the live and known peers. On a narrow card (under 600px)
the column names hide and the details fold into one muted line under the name. Rows are passive.

## Options

| Option     | Type   | Default           | Description                                         |
| ---------- | ------ | ----------------- | --------------------------------------------------- |
| `entity`   | entity |                   | Required. A sensor with an `interfaces` attribute.  |
| `title`    | string | `WireGuard peers` | The title; an empty title shows the default.        |
| `creature` | string |                   | Optional. A creature id whose head every row shows. |

The `interfaces` attribute is a list of interfaces, each with a `peers` list. A peer may carry
`name`, `connected`, `allowed_ips`, `endpoint`, `latest_handshake_age_seconds`, `transfer_rx` and
`transfer_tx`; anything missing or odd shows `—` or `0B`, never an error. Traffic is in `B K M G
T` and follows your Home Assistant profile's number format. Without peers the card says
`WireGuard peers unavailable`.

## Example

```yaml
type: custom:boberopia-wg-peers
entity: sensor.example_wireguard_peers
title: VPN peers
```

## What the heads do

- **Pick themselves** for the card (Wiffle), or `creature`.
- **Happy while the peer is live**, asleep while it is idle; grey when the sensor is missing.
- **Pop once when their mood changes**, and never move otherwise.

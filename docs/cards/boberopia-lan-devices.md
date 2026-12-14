# boberopia-lan-devices

Table of the devices on the local network: address, name, kind, maker and last answer.

![A boberopia-lan-devices: devices with their heads, addresses, makers and Online or Offline pills](../images/lan-devices.png)

## Options

| Option     | Type   | Default           | Description                                                     |
| ---------- | ------ | ----------------- | --------------------------------------------------------------- |
| `entity`   | entity | —                 | Required. Sensor with a `devices` attribute: a list of devices. |
| `title`    | string | `Devices at home` | Title line; an empty title shows the default.                   |
| `creature` | string | —                 | Optional. A creature id whose head every row shows.             |

The title line counts the online and known devices, or says `Scan stopped` while the sensor has no state. Each row shows the address, the name (`Unnamed` without one), the kind, the maker of the network card, an `Online` or `Offline` pill and the time since the last answer. The tooltip of the name gives the MAC address. On a narrow card (under 600px) the column names hide and the details fold into one muted line under the name. With no devices the card shows `No devices found`. The attribute shape is in [data-formats.md](../data-formats.md#boberopia-lan-devices).

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-lan-devices
entity: sensor.lan_devices
```

```yaml
type: custom:boberopia-lan-devices
entity: sensor.lan_devices
title: On the network
```

## Tap and hold

The card has no `tap_action` or `hold_action`, and rows are not tappable.

## Editor fields

`title`, `entity`. `creature` is edited in YAML.

## Creature

**Wiffle, #012**, as a head at the start of every row.

- **Picks itself** for the card, or `creature` for every row.
- **Happy while the device is online**, asleep while it is offline; grey when the scan stopped.
- **Pops once when its mood changes**, and never moves otherwise. With reduced motion turned
  on in the system, it does not pop.

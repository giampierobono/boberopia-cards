# boberopia-switchboard

Rows of toggle bricks, each with its device's creature head: tap toggles, hold opens the entity; sensors are read-only indicators.

![A boberopia-switchboard: Plugsy on top and bricks grouped as Lights and Misc, each with its creature head; on bricks in butter yellow](../images/switchboard.png)

The brick is butter when on and beige when off, and the head wakes up and sleeps with it. Plugsy
lives on the card, unless every button shares another creature (see Creature below).

## Options

| Option     | Type   | Default       | Description                                                              |
| ---------- | ------ | ------------- | ------------------------------------------------------------------------ |
| `title`    | string | `Switchboard` | Title line.                                                              |
| `source`   | string | —             | Muted text at the right of the title.                                    |
| `rows`     | list   | —             | Required list of rows; see below.                                        |
| `min`      | string | `64px`        | Minimum button width, any CSS length. Buttons wrap when they do not fit. |
| `creature` | string | —             | Optional. A creature id to live on the card in place of the one picked.  |

Each item of `rows`:

| Option    | Type   | Default | Description                                                                           |
| --------- | ------ | ------- | ------------------------------------------------------------------------------------- |
| `label`   | string | —       | Row heading.                                                                          |
| `entity`  | entity | none    | Optional. Its state is shown in a tag next to the row heading, or `Offline` in coral. |
| `buttons` | list   | —       | Required list of buttons; see below.                                                  |

Each item of `buttons`:

| Option        | Type   | Default  | Description                                                     |
| ------------- | ------ | -------- | --------------------------------------------------------------- |
| `label`       | string | —        | Text on the brick.                                              |
| `entity`      | entity | —        | Required. The entity to toggle, butter while its state is `on`. |
| `hold_entity` | entity | `entity` | Entity opened in the more-info dialog on a hold.                |

A light that is on also shows its brightness and a dot of its colour. An unavailable or missing entity is disabled and struck through. `sensor` and `binary_sensor` buttons have a dashed outline and only open more-info.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-switchboard
rows:
  - label: Living room
    buttons:
      - label: Main
        entity: light.example_main
      - label: Lamp
        entity: switch.example_lamp
```

```yaml
type: custom:boberopia-switchboard
title: Switchboard
source: tap toggle · hold info
min: 92px
rows:
  - label: Modes
    buttons:
      - label: Cinema
        entity: input_boolean.example_cinema
      - label: Shutters off
        entity: input_boolean.example_shutters_block
        hold_entity: input_datetime.example_shutters_block_until
  - label: Network
    entity: binary_sensor.example_online
    buttons:
      - label: Switch
        entity: switch.example_switch
        hold_entity: sensor.example_switch_power
      - label: Door
        entity: binary_sensor.example_door
```

## Tap and hold

The card has no `tap_action` or `hold_action`; each button handles its own. A tap toggles the entity (`switch`, `light`, `input_boolean`, `fan` and `siren` with their own service, other domains with `homeassistant.toggle`). A hold, and a tap on a sensor, opens the more-info dialog of `hold_entity`, or of `entity`.

## Editor fields

`title`, `source`, `min`. `rows` and `creature` are edited in YAML.

## Creature

**Plugsy, #008**, lives on the card by default, and every brick carries the head of its own
device's creature: Glowmoth on a light, Breezle on a fan, Treekachu on a Christmas plug, Plugsy
when nothing else fits.

- **Follows the group.** When every button's head is the same creature, that creature lives on
  the card: a switchboard of lights gets Glowmoth, a row of Christmas plugs gets Treekachu. A
  mixed group keeps Plugsy. Missing or unavailable buttons still count, by their entity id.
  `creature` overrides it all.
- **Happy while anything is on.** With any switch on, the resident is happy and parked.
- **Sleeps when everything is off.** With every switch off it sleeps. A switchboard is never
  busy, so its resident never walks.
- **Goes grey when offline.** With every button unavailable, unknown or missing it goes grey
  and says so with the card's title, for example `Switchboard: I can't reach these switches`.
  When every one of them is merely unknown it stays quiet.

With reduced motion turned on in the system, the heads do not pop when they change.

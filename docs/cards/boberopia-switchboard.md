# Boberopia Switchboard

`custom:boberopia-switchboard`

Rows of toggle bricks. Each button is a brick with the head of its device's creature: Plugsy,
unless another creature fits the entity better (Breezle on a fan, for example). The brick is
butter when on and beige when off, and the head wakes up and sleeps with it. A tap toggles the
entity, a hold opens more-info. Sensors are read-only: their brick has a dashed outline and a
tap opens more-info. A light that is on shows its brightness and a dot in its colour. Plugsy
lives on the card.

## Options

| Option     | Type   | Default       | Description                                                                          |
| ---------- | ------ | ------------- | ------------------------------------------------------------------------------------ |
| `title`    | string | `Switchboard` | The title.                                                                           |
| `source`   | string |               | A short muted line on the right of the title.                                        |
| `rows`     | list   |               | The rows. Each row has a `label`, an optional `entity` and a `buttons` list.         |
| `min`      | string | `64px`        | The smallest width of a button; the buttons share the row in as many columns as fit. |
| `creature` | string |               | Optional. A creature id to live on the card in place of Plugsy.                      |

Each button takes a `label` and an `entity`, and optionally a `hold_entity` that a hold opens
in place of the entity. A row `entity` shows its state in a tag next to the row label, or
`Offline` in coral. Unavailable or missing buttons are disabled and struck through.

## Example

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
  - label: Living room
    entity: sensor.example_living_status
    buttons:
      - label: Lamp
        entity: light.example_lamp
      - label: Plug
        entity: switch.example_plug
```

## What the creature does

- **Happy while anything is on.** With any switch on, Plugsy is happy and parked.
- **Sleeps when everything is off.** With every switch off it sleeps.
- **Goes grey when offline.** With every button unavailable, unknown or missing it goes grey
  and says so with the card's title, for example `Switchboard: I can't reach these switches`.
  When every one of them is merely unknown it stays quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the heads do not pop when they change.

Set `show_activity: true` to show the number of enabled toggles that are on and the number unavailable in place of the source text.

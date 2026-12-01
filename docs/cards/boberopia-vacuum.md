# Boberopia Vacuum

`custom:boberopia-vacuum`

A robot vacuum. A little floor tile shows the robot: it laps the rug while it cleans (faster on
its way home) and sits on its mint dock when docked or charging. Next to it are the status (the
vacuum's state in words, such as `Cleaning` or `Return to base`, or `Offline`) and the charging
line. Below them the battery is an energy bar, green above 35%, yellow up to 35% and red up to
15%. At the bottom are the command bricks: Start, Pause, Dock, Stop and, when enabled, Locate.
Scuttlebot lives on the card.

## Options

| Option            | Type    | Default  | Description                                                                                 |
| ----------------- | ------- | -------- | ------------------------------------------------------------------------------------------- |
| `entity`          | string  |          | The vacuum entity.                                                                          |
| `title`           | string  | `Vacuum` | The title.                                                                                  |
| `source`          | string  |          | The text on the right of the title (the entity id without it). A tap on it opens more-info. |
| `battery_entity`  | string  |          | A battery sensor. Without it, the vacuum's `battery_level` attribute.                       |
| `charging_entity` | string  |          | A sensor whose state shows as the charging line under the status (such as `Charging`).      |
| `locate`          | boolean | `false`  | `true` adds the Locate brick.                                                               |
| `creature`        | string  |          | Optional. A creature id (such as `breezle`) to live on the card in place of Scuttlebot.     |

The brick of what the robot is doing is lit: Start while it cleans, Pause while paused, Dock while
it heads home or sits on its dock. A brick whose command makes no sense right now is disabled
(Start while cleaning, Dock and Stop while docked), and while the vacuum is unavailable every
brick is disabled. Numbers follow the number format of your Home Assistant profile.

## Example

```yaml
type: custom:boberopia-vacuum
entity: vacuum.example
title: Floor robot
source: ground floor
battery_entity: sensor.example_battery
charging_entity: sensor.example_charging_state
locate: true
```

## What the creature does

- **Works while the robot moves.** While the vacuum cleans or heads back to its dock,
  Scuttlebot is busy and walks along the card's top edge.
- **Sleeps on its dock.** Docked or charging, it naps on its mint dock, parked.
- **Waits awake otherwise.** Paused or idle, it is happy and stays parked.
- **Asks for help when stuck.** When the vacuum reports an error, Scuttlebot is worried and says
  `<name>: I'm stuck, can you help?`.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the robot on the tile stands still and the creature
stays parked.

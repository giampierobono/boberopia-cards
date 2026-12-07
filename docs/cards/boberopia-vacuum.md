# boberopia-vacuum

Robot vacuum panel: a little floor tile with the robot, the status, a battery bar and Start, Pause, Dock and Stop bricks.

![A boberopia-vacuum: Scuttlebot on top, a robot on its dock, the status Cleaning, a battery bar and start, pause, dock, stop and locate buttons](../images/vacuum.png)

The robot laps the rug while it cleans (faster on its way home) and sits on its mint dock when
docked or charging. Next to it are the status (the vacuum's state in words, such as `Cleaning`
or `Return to base`, or `Offline`) and the charging line. Scuttlebot lives on the card.

## Options

| Option            | Type    | Default                   | Description                                                                             |
| ----------------- | ------- | ------------------------- | --------------------------------------------------------------------------------------- |
| `entity`          | entity  | —                         | Required. A `vacuum` entity.                                                            |
| `title`           | string  | `Vacuum`                  | Title line.                                                                             |
| `source`          | string  | the entity id             | Link text at the right of the title; tapping it opens more-info.                        |
| `battery_entity`  | entity  | `battery_level` attribute | Sensor with the battery percentage.                                                     |
| `charging_entity` | entity  | none                      | Entity whose state is shown as the charging line under the status (such as `Charging`). |
| `locate`          | boolean | `false`                   | `true` adds a Locate brick.                                                             |
| `creature`        | string  | —                         | Optional. A creature id (such as `breezle`) to live on the card in place of Scuttlebot. |

The battery is an energy bar: green above 35%, yellow up to 35% and coral up to 15%. The brick of what the robot is doing is lit: Start while it cleans, Pause while paused, Dock while it heads home or sits on its dock. Numbers follow the number format of your Home Assistant profile.

The common option `fill` (true or false) is also accepted; see [Common options](../../README.md#common-options).

## Examples

```yaml
type: custom:boberopia-vacuum
entity: vacuum.example_robot
```

```yaml
type: custom:boberopia-vacuum
entity: vacuum.example_robot
title: Floor robot
source: ground floor
battery_entity: sensor.example_robot_battery
charging_entity: sensor.example_robot_charging
locate: true
```

## Tap and hold

The card has no `tap_action` or `hold_action`. The bricks call the `start`, `pause`, `return_to_base` and `stop` services of the `vacuum` domain (and `locate` when enabled); a brick whose command makes no sense right now is disabled (Start while cleaning, Dock and Stop while docked), and every brick is disabled while the vacuum is unavailable. Tapping the `source` link opens the more-info dialog.

## Editor fields

`entity`, `title`, `source`, `battery_entity`, `charging_entity`, `locate`. `creature` is edited in YAML.

## Creature

**Scuttlebot, #006**, lives on the card.

- **Works while the robot moves.** While the vacuum cleans or heads back to its dock,
  Scuttlebot is busy and walks along the card's top edge, leaving a trail of gathered dust.
- **Sleeps on its dock.** Docked or charging, it naps on its mint dock, parked.
- **Waits awake otherwise.** Paused or idle, it is happy and stays parked.
- **Asks for help when stuck.** When the vacuum reports an error, Scuttlebot is worried and says
  `<name>: I'm stuck, can you help?`.
- **Goes grey when offline.** With the entity missing or unavailable it says
  `<name>: I can't reach this device`; with the state unknown it stays grey and quiet.
- **Can be swapped.** `creature` picks another resident by id.

With reduced motion turned on in the system, the robot on the tile stands still and the creature
stays parked.
